import React from 'react';

export default function useLocalStorage() {

    const saveInStorage = (key: string, value: string) => {
        localStorage.setItem(key, value);
    }

    const getFromStorage = (key: string) => {
        return localStorage.getItem(key);
    }

    const removeFromStorage = (key: string) => {
        localStorage.removeItem(key);
    }

    const clearStorage = () => {
        localStorage.clear();
    }

    return {
        saveInStorage,
        getFromStorage,
        removeFromStorage,
        clearStorage
    };
}