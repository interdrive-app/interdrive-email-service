import {
    Body,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";

interface PasswordRecoveryProps {
    verificationCode: number;
    name: string;
}

export default function PasswordRecovery({
    verificationCode,
    name,
}: PasswordRecoveryProps) {
    return (
        <Html>
            <Head />
            <Body style={main}>
                <Preview>Recuperação de senha</Preview>
                <Container style={container}>
                    <Section style={coverSection}>
                        <Section style={upperSection}>
                            <Img
                                src="https://www.vaide21.com.br/logo.png"
                                width="120"
                                height="160"
                                alt="Vai de 21"
                                style={logo}
                            />
                            <Heading style={h1}>Recupere sua senha</Heading>
                            <Text style={mainText}>
                                Olá, {name}, use o código abaixo para recuperar
                                sua senha.
                            </Text>
                            <Section style={verificationSection}>
                                <Text style={verifyText}>
                                    Código de recuperação
                                </Text>

                                <Text style={codeText}>{verificationCode}</Text>
                                <Text style={validityText}>
                                    (Esse código é válido por 1 hora)
                                </Text>
                            </Section>
                        </Section>
                        <Hr />
                        <Section style={lowerSection}>
                            <Text style={cautionText}>
                                A Equipe Vai de 21 nunca enviará e-mails
                                solicitando que você divulgue ou verifique sua
                                senha, cartão de crédito ou número de conta
                                bancária. Caso você não tenha solicitado a
                                recuperação de senha, ignore este e-mail.
                            </Text>
                        </Section>
                    </Section>
                    <Text style={footerText}>
                        Esta mensagem foi produzida e distribuída pela Vai de
                        21. © {new Date().getFullYear()}, Vai de 21. Todos os
                        direitos reservados.{" "}
                        <Link
                            href="https://vaide21.com.br"
                            target="_blank"
                            style={link}
                        >
                            vaide21.com.br
                        </Link>
                        , Veja nossa{" "}
                        <Link
                            href="https://www.vaide21.com.br/privacidade"
                            target="_blank"
                            style={link}
                        >
                            Política de privacidade
                        </Link>
                        .
                    </Text>
                </Container>
            </Body>
        </Html>
    );
}

PasswordRecovery.PreviewProps = {
    verificationCode: 596853,
    name: "John Doe",
} satisfies PasswordRecoveryProps;

const main = {
    backgroundColor: "#fff",
    color: "#212121",
};

const container = {
    padding: "20px",
    margin: "0 auto",
    backgroundColor: "#eee",
};

const h1 = {
    color: "#333",
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "15px",
};

const link = {
    color: "#2754C5",
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    fontSize: "14px",
    textDecoration: "underline",
};

const text = {
    color: "#333",
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    fontSize: "14px",
    margin: "24px 0",
};

const coverSection = { backgroundColor: "#fff" };

const upperSection = { padding: "25px 35px" };

const lowerSection = { padding: "25px 35px" };

const footerText = {
    ...text,
    fontSize: "12px",
    padding: "0 20px",
};

const verifyText = {
    ...text,
    margin: 0,
    fontWeight: "bold",
    textAlign: "center" as const,
};

const codeText = {
    ...text,
    fontWeight: "bold",
    fontSize: "36px",
    margin: "10px 0",
    textAlign: "center" as const,
};

const validityText = {
    ...text,
    margin: "0px",
    textAlign: "center" as const,
};

const verificationSection = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const mainText = { ...text, marginBottom: "14px" };

const cautionText = { ...text, margin: "0px" };
const logo = {
    margin: "0 auto",
};
