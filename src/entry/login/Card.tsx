import { useState,useEffect, useCallback } from "react";
import { CustomInput} from "#input";

function Card() {
    
    return (
        <> 
            <form>
                <label>
                    Введите номер карты
                     <CustomInput
                            icon="bx bxs-credit-card"
                            minLength={16}
                            maxLength={16}
                            placeholder='xxxx xxxx xxxx xxxx'
                            type="text"
                            >
                     </CustomInput>
                </label>

                <label>
                    Введите пароль
                        <CustomInput
                            icon = ' bxs-lock-alt'                                                 
                            >
                        </CustomInput>  
                </label>
                <button
                    type="submit"
                >
                    Войти
                </button>
            </form>
        </>
    )
}

export default Card
