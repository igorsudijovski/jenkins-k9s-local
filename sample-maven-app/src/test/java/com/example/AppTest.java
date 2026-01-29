package com.example;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for the App class.
 * Demonstrates various JUnit 5 features for the Jenkins CI/CD tutorial.
 */
class AppTest {

    private App app;

    @BeforeEach
    void setUp() {
        app = new App();
    }

    @Test
    @DisplayName("Should return correct greeting message")
    void testGetGreeting() {
        String greeting = app.getGreeting();
        assertNotNull(greeting);
        assertTrue(greeting.contains("Jenkins"));
        assertTrue(greeting.contains("Kubernetes"));
    }

    @Nested
    @DisplayName("Arithmetic Operations")
    class ArithmeticTests {

        @Test
        @DisplayName("Should add two positive numbers correctly")
        void testAddPositiveNumbers() {
            assertEquals(8, app.add(5, 3));
        }

        @Test
        @DisplayName("Should add negative numbers correctly")
        void testAddNegativeNumbers() {
            assertEquals(-8, app.add(-5, -3));
        }

        @Test
        @DisplayName("Should handle addition with zero")
        void testAddWithZero() {
            assertEquals(5, app.add(5, 0));
            assertEquals(0, app.add(0, 0));
        }

        @Test
        @DisplayName("Should subtract two numbers correctly")
        void testSubtract() {
            assertEquals(2, app.subtract(5, 3));
            assertEquals(-2, app.subtract(3, 5));
        }

        @Test
        @DisplayName("Should multiply two numbers correctly")
        void testMultiply() {
            assertEquals(15, app.multiply(5, 3));
            assertEquals(-15, app.multiply(-5, 3));
            assertEquals(0, app.multiply(5, 0));
        }
    }

    @Nested
    @DisplayName("Prime Number Checks")
    class PrimeTests {

        @Test
        @DisplayName("Should identify prime numbers correctly")
        void testPrimeNumbers() {
            assertTrue(app.isPrime(2));
            assertTrue(app.isPrime(3));
            assertTrue(app.isPrime(5));
            assertTrue(app.isPrime(7));
            assertTrue(app.isPrime(11));
            assertTrue(app.isPrime(13));
            assertTrue(app.isPrime(97));
        }

        @Test
        @DisplayName("Should identify non-prime numbers correctly")
        void testNonPrimeNumbers() {
            assertFalse(app.isPrime(0));
            assertFalse(app.isPrime(1));
            assertFalse(app.isPrime(4));
            assertFalse(app.isPrime(6));
            assertFalse(app.isPrime(9));
            assertFalse(app.isPrime(100));
        }

        @Test
        @DisplayName("Should handle negative numbers")
        void testNegativeNumbers() {
            assertFalse(app.isPrime(-1));
            assertFalse(app.isPrime(-7));
        }
    }

    @Nested
    @DisplayName("Factorial Calculations")
    class FactorialTests {

        @Test
        @DisplayName("Should calculate factorial of small numbers")
        void testSmallFactorials() {
            assertEquals(1, app.factorial(0));
            assertEquals(1, app.factorial(1));
            assertEquals(2, app.factorial(2));
            assertEquals(6, app.factorial(3));
            assertEquals(24, app.factorial(4));
            assertEquals(120, app.factorial(5));
        }

        @Test
        @DisplayName("Should calculate factorial of larger numbers")
        void testLargerFactorials() {
            assertEquals(720, app.factorial(6));
            assertEquals(5040, app.factorial(7));
            assertEquals(40320, app.factorial(8));
            assertEquals(3628800, app.factorial(10));
        }

        @Test
        @DisplayName("Should throw exception for negative input")
        void testNegativeFactorial() {
            IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> app.factorial(-1)
            );
            assertTrue(exception.getMessage().contains("negative"));
        }
    }
}
