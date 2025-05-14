import store from './store';


export const RESET_STATE = 'RESET_STATE';

export const resetState = () => store.dispatch({ type: RESET_STATE });
