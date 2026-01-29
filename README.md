# Jenkins on Local Kubernetes: Complete CI/CD Setup Guide

A complete guide to deploying Jenkins on a local Kubernetes cluster with persistent workspace, dynamic build agents, and sample projects for Maven and React.

## 🎯 What You'll Learn

- Deploy Jenkins master on Kubernetes
- Set up a static agent for persistent workspace access
- Configure dynamic Kubernetes agents for builds
- Run Maven and React CI/CD pipelines

## 📋 Prerequisites

- Local Kubernetes cluster (Docker Desktop, minikube, kind, or k3s)
- `kubectl` configured to access your cluster
- Basic understanding of Kubernetes concepts

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Kubernetes Cluster                        │
│                                                              │
│  ┌──────────────────┐    ┌──────────────────────────────┐  │
│  │  Jenkins Master  │    │     Static Agent             │  │
│  │                  │◄───│  (Workspace Persistence)     │  │
│  │  - UI (8080)     │    │                              │  │
│  │  - JNLP (50000)  │    │  PVC: workspace              │  │
│  │                  │    └──────────────────────────────┘  │
│  │  PVC: jenkins-   │                                      │
│  │       home       │    ┌──────────────────────────────┐  │
│  │                  │◄───│  Dynamic Build Pods          │  │
│  └──────────────────┘    │  (Created per build)         │  │
│                          │                              │  │
│                          │  - Maven builds              │  │
│                          │  - Node.js builds            │  │
│                          └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**Key Components:**
- **Jenkins Master**: Orchestrates builds, hosts the UI
- **Static Agent**: Maintains persistent workspace (allows accessing build artifacts)
- **Dynamic Pods**: Ephemeral containers spawned for each build

## 🚀 Quick Start

### Step 1: Create the Data Directories

For local development with hostPath volumes, create the required directories:

```bash
# For Docker Desktop / minikube / kind
sudo mkdir -p /data/jenkins-home
sudo mkdir -p /data/jenkins-workspace
sudo chmod -R 777 /data
```

### Step 2: Deploy Jenkins

```bash
# Apply all manifests in order
kubectl apply -f k8s/00-namespace.yaml
kubectl apply -f k8s/01-rbac.yaml
kubectl apply -f k8s/02-volumes.yaml
kubectl apply -f k8s/03-jenkins-master.yaml

# Wait for Jenkins to be ready
kubectl -n jenkins wait --for=condition=ready pod -l app=jenkins --timeout=300s
```

### Step 3: Access Jenkins

```bash
# Get the initial admin password
kubectl -n jenkins exec -it $(kubectl -n jenkins get pod -l app=jenkins -o jsonpath='{.items[0].metadata.name}') -- cat /var/jenkins_home/secrets/initialAdminPassword
```

Access Jenkins at: **http://localhost:30080**

### Step 4: Install Required Plugins

After logging in, install these plugins:
1. **Kubernetes** - For dynamic agent provisioning
2. **Pipeline** - For Jenkinsfile support
3. **Git** - For SCM integration

Go to: *Manage Jenkins → Plugins → Available plugins*

### Step 5: Configure Kubernetes Cloud

1. Go to *Manage Jenkins → Clouds → New cloud → Kubernetes*
2. Configure:
   - **Name**: `kubernetes`
   - **Kubernetes URL**: `https://kubernetes.default.svc`
   - **Kubernetes Namespace**: `jenkins`
   - **Jenkins URL**: `http://jenkins:8080`
   - **Jenkins tunnel**: `jenkins:50000`
3. Test the connection and save

### Step 6: Set Up the Static Agent

1. Go to *Manage Jenkins → Nodes → New Node*
2. Configure:
   - **Name**: `static-agent`
   - **Type**: Permanent Agent
   - **Remote root directory**: `/home/jenkins/agent`
   - **Labels**: `static-agent`
   - **Launch method**: Launch agent by connecting it to the controller

3. Copy the agent secret shown after saving

4. Update the secret in the agent deployment:
   ```bash
   # Edit the deployment to add your secret
   kubectl -n jenkins edit deployment jenkins-agent
   # Change JENKINS_SECRET value to the copied secret
   ```

5. Deploy the static agent:
   ```bash
   kubectl apply -f k8s/04-jenkins-agent.yaml
   ```

6. Verify the agent connects (check Jenkins nodes page)

## 📦 Sample Projects

### Maven Project

A simple Java application with JUnit 5 tests.

**Structure:**
```
sample-maven-app/
├── pom.xml
├── Jenkinsfile
└── src/
    ├── main/java/com/example/App.java
    └── test/java/com/example/AppTest.java
```

**Pipeline stages:**
1. Checkout
2. Build (`mvn clean compile`)
3. Test (`mvn test`)
4. Package (`mvn package`)

### React Project

A React application with Jest tests.

**Structure:**
```
sample-react-app/
├── package.json
├── Jenkinsfile
├── public/
└── src/
    ├── App.js
    ├── App.test.js
    ├── Calculator.js
    └── Calculator.test.js
```

**Pipeline stages:**
1. Checkout
2. Install Dependencies (`npm ci`)
3. Test (`npm test`)
4. Build (`npm run build`)

## 🔧 Creating a Pipeline Job

1. Go to *New Item → Pipeline*
2. Name your job (e.g., `maven-app` or `react-app`)
3. Under *Pipeline*, select:
   - **Definition**: Pipeline script from SCM
   - **SCM**: Git
   - **Repository URL**: Your git repo URL
   - **Script Path**: `Jenkinsfile`

Or for quick testing, use *Pipeline script* and paste the Jenkinsfile content directly.

## 🔍 How Dynamic Agents Work

When a build starts, the Kubernetes plugin:

1. Reads the pod template from the Jenkinsfile
2. Creates a new pod in the `jenkins` namespace
3. Runs the build steps inside the container
4. Deletes the pod when the build completes

**Example from Maven Jenkinsfile:**
```groovy
agent {
    kubernetes {
        yaml '''
apiVersion: v1
kind: Pod
spec:
  containers:
  - name: maven
    image: maven:3.9-eclipse-temurin-17
    command: ["sleep", "infinity"]
'''
        defaultContainer 'maven'
    }
}
```

## 🐛 Troubleshooting

### Jenkins pod not starting
```bash
kubectl -n jenkins describe pod -l app=jenkins
kubectl -n jenkins logs -l app=jenkins
```

### Static agent not connecting
```bash
# Check agent logs
kubectl -n jenkins logs -l component=agent

# Verify the secret is correct
kubectl -n jenkins get deployment jenkins-agent -o yaml | grep JENKINS_SECRET
```

### Dynamic pods not created
```bash
# Check Jenkins system logs for Kubernetes plugin errors
# Verify RBAC permissions
kubectl -n jenkins auth can-i create pods --as=system:serviceaccount:jenkins:jenkins
```

### Volume mounting issues
```bash
# Check PV/PVC status
kubectl -n jenkins get pv,pvc

# Verify host directories exist and have correct permissions
ls -la /data/
```

## 📚 Understanding the Static Agent

The static agent serves a specific purpose: **workspace persistence**.

In Kubernetes, dynamic agent pods are ephemeral—they're created for a build and destroyed after. This means:
- Build artifacts disappear
- Workspace cannot be browsed in Jenkins UI
- No persistent cache between builds

The static agent solves this by:
- Running continuously with a persistent volume
- Allowing workspace access through Jenkins UI
- Providing a fallback for builds that need persistence

**Note:** For most builds, dynamic pods are preferred (better isolation, scalability). Use the static agent only when workspace persistence is required.

## 🎓 Next Steps

- Add more sophisticated pipelines (multi-branch, webhooks)
- Configure artifact storage (Nexus, Artifactory)
- Set up build notifications (Slack, email)
- Implement GitOps for the sample applications

## 📄 License

MIT License - Feel free to use this for learning and your own projects!

---

**Happy Building! 🏗️**
