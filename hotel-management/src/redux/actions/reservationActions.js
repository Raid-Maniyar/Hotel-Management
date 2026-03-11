export const fetchReservations = () => {
    return async (dispatch) => {
        try {
            const res = await fetch("http://localhost:5000/reservations");
            const data = await res.json();
            dispatch({
                type: "FETCH_RESERVATIONS",
                payload: data
            });
        } catch (error) {
            console.error("Error fetching reservations:", error);
        }
    };
};