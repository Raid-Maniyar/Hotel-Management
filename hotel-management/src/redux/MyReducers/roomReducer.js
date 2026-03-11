const initialState = {
    rooms: []
};

function roomReducer(state = initialState, action) {
    switch(action.type) {
        case "FETCH_ROOMS":
            return {
                ...state,
                rooms: action.payload
            };
        default:
            return state;
    }
}

export default roomReducer;