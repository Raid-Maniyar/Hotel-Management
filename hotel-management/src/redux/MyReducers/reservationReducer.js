const initialState = {
    reservations: []
};

function reservationReducer(state = initialState, action) {
    switch(action.type) {
        case "FETCH_RESERVATIONS":
            return {
                ...state,
                reservations: action.payload
            };
        default:
            return state;
    }
}

export default reservationReducer;