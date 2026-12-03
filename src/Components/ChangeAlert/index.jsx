import React from "react";
import './ChangeAlert.css';
import { useStorageListener } from "./useStorageListener";

function ChangeAlert({ sincronize }) {
    const { show, toggleShow } = useStorageListener(sincronize);

    if (show) {
        return (
            <div className="ChangeAlert-bg">
                <div className="ChangeAlert-container">
                    <p>Parece que cambiaste tus ToDos en otra pestaña o ventana de tu navegador.</p>
                    <p>¿Quieres sincronizar tus ToDos?</p>
                    <button
                        className="TodoForm-button TodoForm-button--add"
                        onClick={toggleShow}
                    >
                        Yes!
                    </button>
                </div>
            </div>
        )
    }
}


export { ChangeAlert };