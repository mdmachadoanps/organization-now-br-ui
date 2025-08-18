import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';
import { AuthReducer } from './reducers/AuthReducer';
import { UsuarioReducer } from './reducers/UsuarioReducer';
import { ClienteReducer } from './reducers/ClienteReducer';

const middleware = applyMiddleware(thunk);

const composeEnhancers =
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const reducers = combineReducers({
    auth: AuthReducer,
    usuarios: UsuarioReducer,
    clientes: ClienteReducer,
});

export const store = createStore(reducers, composeEnhancers(middleware));
