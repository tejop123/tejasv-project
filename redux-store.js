// Redux Store Implementation
const initialState = {
    cart: {},
    totalItems: 0,
    totalCost: 0
};

// Action Types
const ADD_TO_CART = 'ADD_TO_CART';
const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
const CLEAR_CART = 'CLEAR_CART';
const LOAD_CART_FROM_STORAGE = 'LOAD_CART_FROM_STORAGE';

// Action Creators
const addToCart = (plant) => ({
    type: ADD_TO_CART,
    payload: plant
});

const removeFromCart = (plantId) => ({
    type: REMOVE_FROM_CART,
    payload: plantId
});

const updateQuantity = (plantId, quantity) => ({
    type: UPDATE_QUANTITY,
    payload: { plantId, quantity }
});

const clearCart = () => ({
    type: CLEAR_CART
});

const loadCartFromStorage = (cart) => ({
    type: LOAD_CART_FROM_STORAGE,
    payload: cart
});

// Utility function to calculate totals
const calculateTotals = (cart) => {
    const items = Object.values(cart);
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalCost = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return { totalItems, totalCost };
};

// Reducer
const cartReducer = (state = initialState, action) => {
    let newCart;
    let totals;

    switch (action.type) {
        case ADD_TO_CART:
            const plant = action.payload;
            newCart = {
                ...state.cart,
                [plant.id]: state.cart[plant.id] 
                    ? { ...state.cart[plant.id], quantity: state.cart[plant.id].quantity + 1 }
                    : { ...plant, quantity: 1 }
            };
            totals = calculateTotals(newCart);
            return {
                ...state,
                cart: newCart,
                totalItems: totals.totalItems,
                totalCost: totals.totalCost
            };

        case REMOVE_FROM_CART:
            newCart = { ...state.cart };
            delete newCart[action.payload];
            totals = calculateTotals(newCart);
            return {
                ...state,
                cart: newCart,
                totalItems: totals.totalItems,
                totalCost: totals.totalCost
            };

        case UPDATE_QUANTITY:
            const { plantId, quantity } = action.payload;
            if (quantity <= 0) {
                newCart = { ...state.cart };
                delete newCart[plantId];
            } else {
                newCart = {
                    ...state.cart,
                    [plantId]: { ...state.cart[plantId], quantity }
                };
            }
            totals = calculateTotals(newCart);
            return {
                ...state,
                cart: newCart,
                totalItems: totals.totalItems,
                totalCost: totals.totalCost
            };

        case CLEAR_CART:
            return {
                ...state,
                cart: {},
                totalItems: 0,
                totalCost: 0
            };

        case LOAD_CART_FROM_STORAGE:
            const loadedCart = action.payload || {};
            const loadedTotals = calculateTotals(loadedCart);
            return {
                ...state,
                cart: loadedCart,
                totalItems: loadedTotals.totalItems,
                totalCost: loadedTotals.totalCost
            };

        default:
            return state;
    }
};

// Simple Redux Store Implementation
class Store {
    constructor(reducer, initialState) {
        this.reducer = reducer;
        this.state = initialState;
        this.listeners = [];
    }

    getState() {
        return this.state;
    }

    dispatch(action) {
        this.state = this.reducer(this.state, action);
        this.listeners.forEach(listener => listener());
        // Persist to localStorage
        localStorage.setItem('plantCart', JSON.stringify(this.state.cart));
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
}

// Create store instance
const store = new Store(cartReducer, initialState);

// Export for use in other parts of the application
window.PlantStore = {
    store,
    actions: {
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        loadCartFromStorage
    },
    actionTypes: {
        ADD_TO_CART,
        REMOVE_FROM_CART,
        UPDATE_QUANTITY,
        CLEAR_CART,
        LOAD_CART_FROM_STORAGE
    }
};