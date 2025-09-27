"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Link from "@mui/material/Link";
import Divider from "@mui/material/Divider";
import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Grid from "@mui/material/Grid"; // Grid v3 API (uses `size`)


const ITEMS = [
    {
        code: "A01:2021",
        title: "Broken Access Control",
        es: "Control de acceso roto",
        bullets: [
            "Usuarios que acceden a datos de otros",
            "Escalada de privilegios sin autorización",
        ],
        prevention:
            "Control de acceso en backend y pruebas automatizadas para verificar reglas",
    },
    {
        code: "A02:2021",
        title: "Cryptographic Failures",
        es: "Fallos criptográficos",
        bullets: ["No usar HTTPS", "Contraseñas sin cifrado"],
        prevention: "Usar TLS, cifrado robusto y gestión segura de claves",
    },
    {
        code: "A03:2021",
        title: "Injection",
        es: "Inyección",
        bullets: ["SQL Injection", "Command Injection"],
        prevention:
            "Consultas parametrizadas, ORM y validación robusta de entradas",
    },
    {
        code: "A04:2021",
        title: "Insecure Design",
        es: "Diseño inseguro",
        bullets: [
            "Ausencia de ‘seguridad por defecto’",
            "No considerar amenazas en el diseño",
        ],
        prevention:
            "Modelado de amenazas, patrones de diseño seguros y revisiones arquitectónicas",
    },
    {
        code: "A05:2021",
        title: "Security Misconfiguration",
        es: "Configuración incorrecta de seguridad",
        bullets: ["Consolas de administración expuestas", "Headers mal configurados"],
        prevention:
            "Automatizar configuraciones seguras, deshabilitar funciones innecesarias y escaneos regulares",
    },
    {
        code: "A06:2021",
        title: "Vulnerable and Outdated Components",
        es: "Componentes vulnerables o desactualizados",
        bullets: ["jQuery desactualizado", "No aplicar parches"],
        prevention:
            "Inventario de dependencias, análisis de vulnerabilidades y actualizaciones periódicas",
    },
    {
        code: "A07:2021",
        title: "Identification and Authentication Failures",
        es: "Fallos en identificación y autenticación",
        bullets: ["Autenticación débil", "Tokens de sesión predecibles"],
        prevention:
            "MFA, expiración de sesiones y gestores como OAuth2",
    },
    {
        code: "A08:2021",
        title: "Software and Data Integrity Failures",
        es: "Fallos de integridad de software y datos",
        bullets: ["Actualizaciones sin firmas", "Dependencias comprometidas"],
        prevention:
            "Firmado digital, verificación de integridad y políticas DevSecOps",
    },
    {
        code: "A09:2021",
        title: "Security Logging and Monitoring Failures",
        es: "Fallos en registros y monitoreo de seguridad",
        bullets: ["Logs incompletos o ausentes", "Sin integración con SIEM"],
        prevention:
            "Logging centralizado, alertas automatizadas y monitoreo continuo",
    },
    {
        code: "A10:2021",
        title: "Server-Side Request Forgery (SSRF)",
        es: "SSRF",
        bullets: ["Acceso a metadata en la nube", "Bypass de firewalls"],
        prevention: "Validar URLs, listas blancas y segmentación de red",
    },
];

export default function Page() {
    return (
        <>
            <AppBar position="sticky" color="default" elevation={0}>
                <Toolbar sx={{ gap: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        OWASP Top 10 – 2021
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <Button
                        component={Link}
                        href="https://owasp.org/Top10/"
                        target="_blank"
                        rel="noopener"
                        variant="contained"
                    >
                        Ver en OWASP
                    </Button>
                </Toolbar>
            </AppBar>

            {/* Hero */}
            <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
                <Container maxWidth="lg">
                    <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Typography component="h1" variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
                                Riesgos críticos en aplicaciones web
                            </Typography>
                            <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                                El OWASP Top 10 es una referencia clave para priorizar seguridad
                                desde el diseño hasta el despliegue.
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                            ¿Qué es?
                                        </Typography>
                                        <Typography color="text.secondary">
                                            Una clasificación global de los riesgos más críticos basada
                                            en datos reales y consenso de expertos.
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                            ¿Para quién?
                                        </Typography>
                                        <Typography color="text.secondary">
                                            Desarrolladores, arquitectos y responsables de seguridad que
                                            buscan reducir la superficie de ataque.
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                            <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
                                <Button variant="contained" size="large" href="#riesgos">
                                    Ver los 10 riesgos
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    component={Link}
                                    href="https://github.com/OWASP/Top10"
                                    target="_blank"
                                    rel="noopener"
                                >
                                    Repositorio
                                </Button>
                            </Box>
                        </Grid>

                        <Grid size={{ xs: 12, md: 5 }}>
                            <Card sx={{ p: 1 }}>
                                <CardContent>
                                    <Typography variant="subtitle2" color="text.secondary">
                                        Checklist de adopción
                                    </Typography>
                                    <Divider sx={{ my: 1.5 }} />
                                    <Grid container spacing={1.5} columns={{ xs: 6, sm: 12 }}>
                                        {[
                                            "Modelado de amenazas",
                                            "MFA y gestión de sesiones",
                                            "Cifrado en tránsito y en reposo",
                                            "Políticas de actualización",
                                            "Headers de seguridad",
                                            "Logs y monitoreo",
                                        ].map((item) => (
                                            <Grid key={item} size={{ xs: 3, sm: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 1,
                                                        typography: "body2",
                                                    }}
                                                >
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            width: 8,
                                                            height: 8,
                                                            borderRadius: 1,
                                                            bgcolor: "primary.main",
                                                            display: "inline-block",
                                                        }}
                                                    />
                                                    {item}
                                                </Box>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Lista OWASP */}
            <Box id="riesgos" component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.paper" }}>
                <Container maxWidth="lg">
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        OWASP Top 10 – 2021
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        Descripción pedagógica de los riesgos con ejemplos y prevención.
                    </Typography>

                    <Grid container spacing={3}>
                        {ITEMS.map((item) => (
                            <Grid key={item.code} size={{ xs: 12, sm: 6, md: 4 }}>
                                <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                                    <CardContent>
                                        <Typography variant="overline" sx={{ letterSpacing: 0.6 }}>
                                            {item.code}
                                        </Typography>
                                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                            {item.title} <Box component="span" sx={{ color: "text.secondary", fontWeight: 500 }}>({item.es})</Box>
                                        </Typography>
                                        <Box component="ul" sx={{ pl: 2, m: 0, color: "text.secondary" }}>
                                            {item.bullets.map((b) => (
                                                <Box key={b} component="li" sx={{ mb: 0.5 }}>
                                                    {b}
                                                </Box>
                                            ))}
                                        </Box>
                                    </CardContent>
                                    <Box sx={{ flexGrow: 1 }} />
                                    <CardActions sx={{ pt: 0, px: 2, pb: 2 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Prevención:</strong> {item.prevention}
                                        </Typography>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            <Box sx={{ py: { xs: 6, md: 8 } }}>
                <Container>
                    <Card sx={{ p: { xs: 2, sm: 3 } }}>
                        <CardContent>
                            <Grid container spacing={2} alignItems="center">
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <Typography variant="h5" gutterBottom>Conclusión</Typography>
                                    <Typography color="text.secondary">
                                        El OWASP Top 10 no es solo una lista. Es una guía práctica para integrar
                                        seguridad en el ciclo de vida del software. Adoptar estos principios reduce
                                        de forma significativa la superficie de ataque.
                                    </Typography>
                                </Grid>

                            </Grid>
                        </CardContent>
                    </Card>
                </Container>
            </Box>


        </>
    );
}
