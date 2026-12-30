import { CustomInput} from "#input";
function Phone() {
    return (
        <>  <form>
                <label>
                    Номер телефона:
                    <CustomInput
                        icon='bx bx-phone'                        
                        id="phone"
                        type="tel"
                        placeholder="+7 800 555 35 35"
                        >
                    </CustomInput>                 
                </label> 
                <label>
                    Введите пароль
                    <CustomInput
                        icon='bxs-lock-alt'                                                                                                                                               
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

export default Phone
