'use client';


import * as React from 'react';
import Link from 'next/link';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  Divider,
  Chip,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  IconButton,
  CssBaseline,
  Grid,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BugReportIcon from '@mui/icons-material/BugReport';
import InsightsIcon from '@mui/icons-material/Insights';
import SecurityIcon from '@mui/icons-material/Security';
import AssessmentIcon from '@mui/icons-material/Assessment';
import VerifiedIcon from '@mui/icons-material/Verified';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import ScienceIcon from '@mui/icons-material/Science';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import MenuIcon from '@mui/icons-material/Menu';
import { PageContainer } from '@toolpad/core';



const objetivos = [
  'Garantizar la conformidad con los requisitos del cliente.',
  'Detectar y prevenir errores de forma temprana.',
  'Optimizar la eficiencia del proceso de desarrollo.',
  'Aumentar la satisfacción del usuario final.',
  'Reducir los costos de retrabajo y mantenimiento.',
];


const actividades = [
  {
    icon: <ArchitectureIcon />,
    titulo: 'Revisión de Requisitos',
    texto: 'Validar que los requisitos sean claros, completos y verificables.',
  },
  {
    icon: <InsightsIcon />,
    titulo: 'Evaluación de Procesos',
    texto:
      'Asegurar que los procesos definidos (por ejemplo, en modelos como CMMI, ISO 9001) se estén siguiendo correctamente.',
  },
  {
    icon: <VerifiedIcon />,
    titulo: 'Auditorías de Calidad',
    texto: 'Revisión formal del cumplimiento con los procedimientos establecidos.',
  },
  {
    icon: <AssessmentIcon />,
    titulo: 'Métricas de Calidad',
    texto:
      'Recolectar y analizar datos clave como defectos por módulo, cobertura de pruebas, tasa de fallas, etc.',
  },
  {
    icon: <BugReportIcon />,
    titulo: 'Gestión de Defectos',
    texto:
      'Establecer flujos de trabajo para el registro, análisis y resolución de errores.',
  },
];


const roles = [
  {
    titulo: 'Ingeniero de Calidad',
    texto: 'Define estrategias de aseguramiento y revisa procesos.',
  },
  { titulo: 'Tester / QA Analyst', texto: 'Diseña y ejecuta casos de prueba.' },
  {
    titulo: 'Líder de QA',
    texto: 'Coordina esfuerzos de calidad en el equipo.',
  },
  {
    titulo: 'Desarrollador',
    texto:
      'Aplica TDD, revisiones de código y pruebas unitarias como parte del proceso.',
  },
];
const normas = [
  'ISO/IEC 25010',
  'CMMI',
  'ISO 9001',
  'IEEE 730',
];


const herramientas = [
  { grupo: 'Gestión de pruebas', items: ['TestRail', 'Zephyr', 'Xray'] },
  {
    grupo: 'CI y pruebas automatizadas',
    items: ['Jenkins', 'GitHub Actions', 'Selenium', 'Cypress'],
  },
  { grupo: 'Métricas y bugs', items: ['Jira', 'Bugzilla', 'SonarQube'] },
];


const beneficios = [
  'Productos más estables y confiables.',
  'Reducción de costos post-entrega.',
  'Mayor confianza del cliente.',
  'Mejora continua del proceso de desarrollo.',
];


const desafios = [
  'Falta de cultura de calidad.',
  'Presiones de tiempo y presupuesto.',
  'Inadecuada automatización de pruebas.',
  'Resistencia a procesos formales.',
];




export default function HomePage() {




  return (
    <PageContainer>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, background: 'radial-gradient(1200px 600px at 20% -10%, rgba(11,105,255,0.25), transparent), radial-gradient(900px 400px at 100% 0%, rgba(0,191,166,0.18), transparent)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} columns={{ xs: 4, sm: 8, md: 12 }} alignItems="center">
            <Grid size={{xs:12, md:7}} >
              <Typography variant="h1" sx={{ fontSize: { xs: 36, md: 56 }, mb: 2 }}>
                Aseguramiento de la Calidad de Software (SQA)
              </Typography>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Implementa un sistema de calidad integral que previene errores, optimiza procesos y eleva la satisfacción del cliente durante todo el ciclo de vida del software.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained" size="large" href="#que-es">Empezar</Button>
                <Button variant="outlined" size="large" href="#actividades">Ver actividades</Button>
              </Stack>
            </Grid>
            <Grid size={{xs:12, md:5}} >
              <Paper elevation={0} sx={{ p: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
                <Typography variant="h6" gutterBottom>
                  KPI de calidad
                </Typography>
                <List>
                  {[
                    ['Cobertura de pruebas', '≥ 80% en módulos críticos'],
                    ['Tasa de fallas', '≤ 1% en producción'],
                    ['Tiempo de resolución', '≤ 24h para P1'],
                  ].map(([k, v]) => (
                    <ListItem key={k} disableGutters>
                      <ListItemIcon>
                        <CheckCircleIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={k} secondary={v} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Container maxWidth="lg">
        {/* ¿QUÉ ES? */}
        <Box id="que-es" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Grid container spacing={4} columns={{ xs: 4, sm: 8, md: 12 }}>
            <Grid size={{xs:12, md:7}} >
              <Typography variant="h2" gutterBottom>
                ¿Qué es el Aseguramiento de la Calidad de Software (SQA)?
              </Typography>
              <Typography>
                El Aseguramiento de la Calidad de Software (Software Quality Assurance, SQA) es un conjunto sistemático de actividades planificadas que aseguran que los procesos de desarrollo, mantenimiento y operación del software cumplen con estándares de calidad predefinidos. No se limita a la prueba de software; incluye todas las fases del ciclo de vida del desarrollo, desde los requisitos hasta el mantenimiento.
              </Typography>
            </Grid>
            <Grid size={{xs:12, md:5}} >
              <Paper elevation={0} sx={{ p: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
                <Typography variant="subtitle1" gutterBottom>
                  QA ≠ Testing
                </Typography>
                <Typography variant="body2">
                  El testing es una actividad dentro de QA. QA cubre todo el proceso y se enfoca en prevenir errores, mientras que el testing se enfoca en detectarlos.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
        <Divider flexItem sx={{ opacity: 0.1 }} />


        {/* OBJETIVOS */}
        <Box id="objetivos" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" gutterBottom>
            Objetivos del Aseguramiento de la Calidad
          </Typography>
          <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
            {objetivos.map((obj) => (
              <Grid key={obj} size={{xs:12, sm:4, md:4}}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                      <CheckCircleIcon color="primary" />
                      <Typography variant="h6">{obj.split('.')[0]}</Typography>
                    </Stack>
                    <Typography variant="body2">{obj}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Divider flexItem sx={{ opacity: 0.1 }} />


        {/* ACTIVIDADES CLAVE */}
        <Box id="actividades" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" gutterBottom>
            Actividades Clave del SQA
          </Typography>
          <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
            {actividades.map((a) => (
              <Grid key={a.titulo} size={{xs:12, sm:4, md:4}}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                      {a.icon}
                      <Typography variant="h6">{a.titulo}</Typography>
                    </Stack>
                    <Typography variant="body2">{a.texto}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Divider flexItem sx={{ opacity: 0.1 }} />


        {/* ROLES */}
        <Box id="roles" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" gutterBottom>
            Roles en el Aseguramiento de la Calidad
          </Typography>
          <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
            {roles.map((r) => (
              <Grid key={r.titulo} size={{xs:12, sm:4, md:3}} >
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {r.titulo}
                    </Typography>
                    <Typography variant="body2">{r.texto}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Divider flexItem sx={{ opacity: 0.1 }} />


        {/* NORMAS */}
        <Box id="normas" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" gutterBottom>
            Modelos y Normas Relacionadas
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {normas.map((n) => (
              <Chip key={n} label={n} color="default" variant="outlined" />
            ))}
          </Stack>
        </Box>


        <Divider flexItem sx={{ opacity: 0.1 }} />
        {/* HERRAMIENTAS */}
        <Box id="herramientas" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" gutterBottom>
            Herramientas de Apoyo
          </Typography>
          <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
            {herramientas.map((h) => (
              <Grid key={h.grupo} size={{xs:12, sm:4, md:4}} >
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {h.grupo}
                    </Typography>
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                      {h.items.map((it: string) => (
                        <Chip key={it} label={it} color="primary" variant="outlined" />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Divider flexItem sx={{ opacity: 0.1 }} />


        {/* RELACIÓN QA / TESTING */}
        <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Grid container spacing={4} columns={{ xs: 4, sm: 8, md: 12 }} alignItems="stretch">
            <Grid size={{xs:12, md:6}} >
              <Paper elevation={0} sx={{ p: 3, height: '100%', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Typography variant="h3" gutterBottom>
                  Relación entre QA y Testing
                </Typography>
                <Typography>
                  QA ≠ Testing. El testing es una actividad dentro de QA. QA cubre todo el proceso y se enfoca en prevenir errores, mientras que el testing se enfoca en detectarlos.
                </Typography>
              </Paper>
            </Grid>
            <Grid size={{xs:12, md:6}}>
              <Paper elevation={0} sx={{ p: 3, height: '100%', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Typography variant="h6" gutterBottom>
                  Beneficios clave
                </Typography>
                <List>
                  {beneficios.map((b) => (
                    <ListItem key={b} disableGutters>
                      <ListItemIcon>
                        <SecurityIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={b} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Grid>
          </Grid>
        </Box>
        <Divider flexItem sx={{ opacity: 0.1 }} />


        {/* DESAFÍOS */}
        <Box id="desafios" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" gutterBottom>
            Desafíos Comunes
          </Typography>
          <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
            {desafios.map((d) => (
              <Grid key={d} size={{xs:12, sm:4, md:3}} >
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <ScienceIcon />
                      <Typography variant="body1">{d}</Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>


        <Divider flexItem sx={{ opacity: 0.1 }} />
        {/* CONCLUSIÓN */}
        <Box id="conclusion" component="section" sx={{ py: { xs: 6, md: 10 } }}>
          <Grid container spacing={4} columns={{ xs: 4, sm: 8, md: 12 }} alignItems="center">
            <Grid size={{xs:12, md:8}} >
              <Typography variant="h2" gutterBottom>
                Conclusión
              </Typography>
              <Typography>
                El aseguramiento de la calidad no es opcional si se busca sostenibilidad, escalabilidad y competitividad en el desarrollo de software. Su implementación rigurosa reduce errores, aumenta la eficiencia del equipo y protege la reputación de la empresa.
              </Typography>
            </Grid>
            <Grid size={{xs:12, md:4}} >
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button fullWidth variant="contained" size="large" href="#objetivos">
                  Adoptar SQA
                </Button>
                <Button fullWidth variant="outlined" size="large" href="#actividades">
                  Ver plan
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Container>
      {/* FOOTER */}
      <Box component="footer" sx={{ py: 6, borderTop: '1px solid rgba(255,255,255,0.08)', mt: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }} alignItems="center">
            <Grid size={{xs:12, md:6}} >

            </Grid>

          </Grid>
        </Container>
      </Box>

    </PageContainer>
  );
}
