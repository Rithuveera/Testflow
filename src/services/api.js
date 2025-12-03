const API_BASE_URL = '/api';

export const api = {
    // Requirements
    getRequirements: async (product) => {
        const url = product
            ? `${API_BASE_URL}/requirements?product=${encodeURIComponent(product)}`
            : `${API_BASE_URL}/requirements`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch requirements');
        return response.json();
    },

    createRequirement: async (data) => {
        const response = await fetch(`${API_BASE_URL}/requirements`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to create requirement');
        return response.json();
    },

    updateRequirement: async (id, data) => {
        const response = await fetch(`${API_BASE_URL}/requirements/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update requirement');
        return response.json();
    },

    deleteRequirement: async (id) => {
        const response = await fetch(`${API_BASE_URL}/requirements/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete requirement');
        return response.json();
    },

    // Test Cases
    getTestCases: async (product) => {
        const url = product
            ? `${API_BASE_URL}/test-cases?product=${encodeURIComponent(product)}`
            : `${API_BASE_URL}/test-cases`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch test cases');
        return response.json();
    },

    createTestCase: async (data) => {
        const response = await fetch(`${API_BASE_URL}/test-cases`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to create test case');
        return response.json();
    },

    updateTestCase: async (id, data) => {
        const response = await fetch(`${API_BASE_URL}/test-cases/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update test case');
        return response.json();
    },

    deleteTestCase: async (id) => {
        const response = await fetch(`${API_BASE_URL}/test-cases/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete test case');
        return response.json();
    },

    // Executions
    getExecutions: async (product) => {
        const url = product
            ? `${API_BASE_URL}/executions?product=${encodeURIComponent(product)}`
            : `${API_BASE_URL}/executions`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch executions');
        return response.json();
    },

    getStats: async (product) => {
        const url = product
            ? `${API_BASE_URL}/executions/stats?product=${encodeURIComponent(product)}`
            : `${API_BASE_URL}/executions/stats`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch stats');
        return response.json();
    },

    createExecution: async (data) => {
        const response = await fetch(`${API_BASE_URL}/executions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to create execution');
        return response.json();
    },

    // Auth
    login: async (credentials) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login failed');
        }
        return response.json();
    },

    register: async (credentials) => {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Registration failed');
        }
        return response.json();
    }
};
