import {
    Body,
    Button,
    Container,
    Head,
    Html,
    Img,
    Preview,
    Section,
    Text,
} from "@react-email/components";

interface NewAdminEmailProps {
    name: string;
    email: string;
    password: string;
}


export const NewAdminEmail = ({
    email,
    name,
    password,
}: NewAdminEmailProps) => (
    <Html>
        <Head />
        <Body style={main}>
            <Preview>Bem-vindo à equipe de administração Vai de 21</Preview>
            <Container style={container}>
                <Img
                    src="https://www.vaide21.com.br/logo.png"
                    width="120"
                    height="160"
                    alt="Vai de 21"
                    style={logo}
                />
                <Text style={paragraph}>Olá, {name},</Text>
                <Text style={paragraph}>
                    Bem-vindo à equipe administrativa Vai de 21. Para acessar o
                    Dashboard use as credenciais abaixo:
                </Text>
                <Text style={paragraph}>Email: {email}</Text>
                <Text style={paragraph}>Senha: {password}</Text>
                <Text style={paragraph}>
                    Aconselhamos que troque a senha ao entrar no Dashboard por
                    segurança
                </Text>
                <Section style={btnContainer}>
                    <Button style={button} href="https://admin.vaide21.com.br">
                        Acessar o Dashboard
                    </Button>
                </Section>
            </Container>
        </Body>
    </Html>
);

NewAdminEmail.PreviewProps = {
    email: "daniel.dxdb@gmail.com",
    name: "Daniel Lopes",
    password: "1q2w3e!Q@W#E",
} as NewAdminEmailProps;

export default NewAdminEmail;

const main = {
    backgroundColor: "#ffffff",
    fontFamily:
        "-apple-system,BlinkMacSystemFont,Roboto,Oxygen-Sans,Ubuntu,Cantarell,sans-serif",
};

const container = {
    margin: "0 auto",
    padding: "20px 0 48px",
};

const logo = {
    margin: "0 auto",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "26px",
};

const btnContainer = {
    textAlign: "center" as const,
};

const button = {
    backgroundColor: "#5F51E8",
    borderRadius: "3px",
    color: "#fff",
    fontSize: "16px",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "block",
    padding: "12px",
};

