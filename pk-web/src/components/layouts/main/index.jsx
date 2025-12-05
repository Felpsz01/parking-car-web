import logo from './../../../images/logo.pk-web.svg'
import './style.css'
export const Main = () => {
    return (
        <main>
            <div className="login-container">
                <img src={logo} />
                <div className="inputs">
                    <div className="login">
                        <label htmlFor="email-user">Email:</label>
                        <input type="email" name="" id="email-user" placeholder="Digite seu E-mail" />
                    </div>
                    <div className="senha">
                        <label htmlFor="pass-user">Password:</label>
                        <input type="password" name="" id="pass-user" placeholder="Digite sua Senha" />
                    </div>
                </div>
            </div>
        </main>
    )
}