import { clearErrorMessage, onSetErrorMessage, type AppDispatch } from "../store";

type ErrorPayload = string | { msg: string; type: string };
type time = number | undefined;

export const setMessage = (payload: ErrorPayload, time: time, dispatch: AppDispatch) => {
    if (typeof payload === 'string') {
        dispatch(onSetErrorMessage(payload));
    } else {
        dispatch(onSetErrorMessage({ msg: payload.msg, type: payload.type }));
    }

    setTimeout(() => {
        dispatch(clearErrorMessage());
    }, time || 5000);
};

