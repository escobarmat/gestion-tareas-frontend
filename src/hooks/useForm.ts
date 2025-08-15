import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import type { Comment } from '../interfaces';


type FormValidations<T> = {
    [K in keyof T]?: [(value: T[K]) => boolean, string];
};

type FormValidationState<T> = {
    [K in keyof T as `${string & K}Valid`]?: string | null;

} & {
    [key: string]: string | null;
};



export const useForm =<T extends Record<string, any>>( initialForm: T , formValidations:FormValidations<T> = {}, ) => {
    
    const [ formState, setFormState ] = useState( initialForm );
    const [ formValidation, setFormValidation ] = useState<FormValidationState<T>>({});

    useEffect(() => {
        createValidators();
    }, [ formState ])

    const hasInitialized = useRef(false);


    useEffect(() => {
        if (!hasInitialized.current) {
            setFormState(initialForm);
            hasInitialized.current = true;
        }
    }, []);

    const [formSubmitted, setformSubmitted] = useState(false);

    const [commentErrors, setCommentErrors] = useState<string[]>([]);


    const validateComments = (comments: { text: string }[]) => {
        const errors = comments.map(c =>
            c.text.trim().length >= 6 ? '' : 'Debe tener al menos 6 caracteres'
        );
        setCommentErrors(errors);
        return errors.every(error => error === '');
    };

    
    const isFormValid = useMemo( () => {

        for (const formValue of Object.keys( formValidation )) {
            if ( formValidation[formValue] !== null ) return false;
        }

        return true;
    }, [ formValidation ])

    const setCustomValue = <K extends keyof T>(key: K, value: T[K]) => {
        setFormState(prev => ({
            ...prev,
            [key]: value,
        }));
    };


const onAddComment = (createdBy?: string) => {
    setFormState({
            ...formState,
            comments: [
            ...formState.comments,
            { text: '', createdBy: createdBy || 'Invitado' },
            ],
        });
    };


    const onRemoveComment = (index: number) => {
        const updated = formState.comments.filter((_:Comment, i:number) => i !== index);
        setFormState({
            ...formState,
            comments: updated,
        });
    };

    



    const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        // Detectar si es un campo de comentario (ej: comments.0.text)
        const commentMatch = name.match(/^comments\.(\d+)\.text$/);

        if (commentMatch) {
            const index = parseInt(commentMatch[1], 10);
            const updatedComments = [...formState.comments];
            updatedComments[index] = {
            ...updatedComments[index],
            text: value,
            };
            setFormState({
            ...formState,
            comments: updatedComments,
            });
        } else {
            setFormState({
            ...formState,
            [name]: value,
            });
        }
    };



    const onResetForm = (newState?: T) => {
        setFormState(newState ?? initialForm);
    };

    const createValidators = () => {
        const formCheckedValues: { [key: string]: string | null } = {};

        for (const formField of Object.keys(formValidations) as Array<keyof typeof formValidations>) {
            const [fn, errorMessage] = formValidations[formField]!;

            formCheckedValues[`${String(formField)}Valid`] = fn(formState[formField]) ? null : errorMessage;
        }

        setFormValidation(formCheckedValues as FormValidationState<T>);
    };



    return {
        ...formState,
        formState,
        commentErrors,
        validateComments,
        onInputChange,
        onResetForm,
        onAddComment,
        onRemoveComment,
        setFormState,
        formSubmitted, 
        setformSubmitted,
        setCustomValue,

        ...formValidation,
        isFormValid
    }
}