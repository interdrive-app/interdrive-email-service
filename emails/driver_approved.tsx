import {
    Body,
    Button,
    Container,
    Head,
    Hr,
    Html,
    Img,
    Preview,
    Section,
    Text,
} from "@react-email/components";

export const DriverApprovedEmail = () => (
    <Html>
        <Head />
        <Body style={main}>
            <Preview>Motorista aprovado</Preview>
            <Container style={container}>
                <Section style={box}>
                    <Img
                        src="https://www.vaide21.com.br/logo.png"
                        width="120"
                        height="160"
                        alt="Vai de 21"
                        style={logo}
                    />
                    <Hr style={hr} />
                    <Text style={paragraph}>
                        Seu cadastro de motorista foi aprovado!
                    </Text>
                    <Text style={paragraph}>
                        Você já pode começar a usar Vai de 21 para receber
                        corridas.
                    </Text>
                    <Button style={button} href="motorista21://app">
                        Abrir o app
                    </Button>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default DriverApprovedEmail;

const main = {
    backgroundColor: "#f6f9fc",
    fontFamily: "-apple-system,BlinkMacSystemFont,Roboto,Ubuntu,sans-serif",
};

const container = {
    backgroundColor: "#ffffff",
    margin: "0 auto",
    padding: "20px 0 48px",
    marginBottom: "64px",
};

const box = {
    padding: "0 48px",
};

const hr = {
    borderColor: "#e6ebf1",
    margin: "20px 0",
};

const paragraph = {
    color: "#525f7f",

    fontSize: "16px",
    lineHeight: "24px",
    textAlign: "left" as const,
};

const button = {
    backgroundColor: "#656ee8",
    borderRadius: "5px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "block",
    padding: "10px",
};
const logo = {
    margin: "0 auto",
};

