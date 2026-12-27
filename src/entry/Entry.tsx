import {
    LoginProvider,
} from "#entry/LoginContext"

import "#entry/style.css"


function Entry({children}) {
    return (
        <>
            <form className='root'>
                <h1>
                    Nexus bank
                </h1>
                <nav>
                    <LoginProvider>
                        {children}
                    </LoginProvider>
                </nav>
            </form>
        </>
    )
}

export default Entry
