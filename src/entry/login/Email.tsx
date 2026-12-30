import { CustomInput} from "#input";
function Email() {
    return (
        <>
            <form>
                <label>
                    Введите почту
                        <CustomInput                    
                            icon=' bx-user'                      
                            placeholder='Name'
                            type="email"                           
                        >                            
                        </CustomInput>                
                </label>

                <label>
                    Введите пароль
                        <CustomInput
                            icon =' bxs-lock-alt'                                                  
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

export default Email
