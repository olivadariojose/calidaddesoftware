'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Stack,
  Divider,
  Grid,
} from '@mui/material'
import { ThemeProvider, createTheme, responsiveFontSizes } from '@mui/material/styles'



// Utilidades de UI
function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <Box id={id} component="section" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12 }}>
            <Typography variant="h4" component="h2" gutterBottom>
              {title}
            </Typography>
            {subtitle ? (
              <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
                {subtitle}
              </Typography>
            ) : null}
          </Grid>
          {children}
        </Grid>
      </Container>
    </Box>
  )
}

export default function Page() {
  return (
    <>

      {/* Header */}
      <AppBar position="sticky" color="default" elevation={0}>
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Calidad de Software
          </Typography>
          <Button component={Link} href="#estandares" color="primary">Estándares</Button>
          <Button component={Link} href="#comparativa" color="primary">Comparativa</Button>
          <Button component={Link} href="#roles" color="primary">Roles</Button>
          <Button component={Link} href="#analisis" color="primary">Análisis</Button>

        </Toolbar>
      </AppBar>

      {/* Hero */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h2" component="h1" gutterBottom>
                Estándares y aseguramiento de calidad del software
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Marco integral para construir software confiable, seguro y mantenible apoyado en normas reconocidas por la industria.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button size="large" variant="contained" color="primary" component={Link} href="#estandares">
                  Ver estándares
                </Button>
                <Button size="large" variant="outlined" color="primary" component={Link} href="#comparativa">
                  Comparar modelos
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card elevation={0} sx={{ borderRadius: 4, p: { xs: 2, md: 4 },  }}>
                <Grid container spacing={2}>
                  {[
                    { label: 'Funcionalidad' },
                    { label: 'Fiabilidad' },
                    { label: 'Usabilidad' },
                    { label: 'Eficiencia' },
                    { label: 'Mantenibilidad' },
                    { label: 'Portabilidad' },
                    { label: 'Compatibilidad' },
                    { label: 'Seguridad' },
                  ].map((item) => (
                    <Grid key={item.label} size={{ xs: 6, sm: 4 }}>
                      <Chip label={item.label} variant="outlined" sx={{ width: '100%' }} />
                    </Grid>
                  ))}
                </Grid>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 1. Estándares internacionales y calidad del software */}
      <Section id="estandares" title="1. Estándares internacionales y calidad del software">
        <Grid size={{ xs: 12, md: 4 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                ISO/IEC 25010 – Modelo de calidad del producto software
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Propósito
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Define un marco para evaluar la calidad de un producto software a través de ocho características principales, desglosadas en subcaracterísticas.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Aplicación
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Se utiliza para definir criterios de calidad desde etapas tempranas del desarrollo. Ejemplo: una empresa bancaria lo aplica para garantizar alta seguridad, usabilidad y fiabilidad.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Beneficios
              </Typography>
              <List dense>
                {[
                  'Mejora la comunicación entre stakeholders.',
                  'Facilita la trazabilidad de requisitos de calidad.',
                  'Permite medir y evaluar productos terminados de forma objetiva.',
                ].map((t) => (
                  <ListItem key={t} sx={{ py: 0 }}>
                    <ListItemText primaryTypographyProps={{ variant: 'body2' }} primary={t} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                ISO/IEC/IEEE 29119 – Estándares de pruebas de software
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Propósito
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Conjunto de normas para procesos, documentación y técnicas de prueba. Cubre desde estrategia hasta ejecución y reporte.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Aplicación
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Útil para implementar procesos de testing consistentes. Ejemplo: una empresa con múltiples clientes lo usa para estructurar planes y casos de prueba.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Beneficios
              </Typography>
              <List dense>
                {[
                  'Reducción de errores por inconsistencias en pruebas.',
                  'Mejora de la cobertura y repetibilidad de las pruebas.',
                  'Documentación clara y trazable de todo el ciclo de testing.',
                ].map((t) => (
                  <ListItem key={t} sx={{ py: 0 }}>
                    <ListItemText primaryTypographyProps={{ variant: 'body2' }} primary={t} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                IEEE 730 – Estándar de planes de aseguramiento de la calidad
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Propósito
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Define contenidos mínimos y estructura de un SQA Plan: actividades, responsables, métricas, revisiones y auditorías.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Aplicación
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Se usa para formalizar el enfoque de calidad en un proyecto. Ejemplo: una startup lo adopta para asegurar que todos los entregables cumplan criterios de calidad.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Beneficios
              </Typography>
              <List dense>
                {[
                  'Organización estructurada de responsabilidades.',
                  'Reducción de riesgos y errores.',
                  'Visibilidad y control de calidad durante todo el proyecto.',
                ].map((t) => (
                  <ListItem key={t} sx={{ py: 0 }}>
                    <ListItemText primaryTypographyProps={{ variant: 'body2' }} primary={t} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Section>

      {/* 2. Comparativa de modelos de calidad */}
      <Section id="comparativa" title="2. Comparativa de modelos de calidad">
        <Grid size={{ xs: 12 }}>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
            <Table aria-label="comparativa de modelos" size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Característica</TableCell>
                  <TableCell>ISO/IEC 25010</TableCell>
                  <TableCell>McCall</TableCell>
                  <TableCell>Boehm</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { c: 'Enfoque', a: 'Características y subcaracterísticas', b: 'Factores de calidad divididos en 3 grupos', d: 'Modelo jerárquico basado en atributos' },
                  { c: 'Año de publicación', a: '2011 (revisión de ISO 9126)', b: '1977', d: '1978' },
                  { c: 'Categorías', a: '8 características principales', b: 'Operación, Transición, Revisión', d: 'Utilidad, Mantenibilidad, Portabilidad' },
                  { c: 'Nivel de detalle', a: 'Alto', b: 'Medio', d: 'Medio' },
                  { c: 'Aplicabilidad', a: 'Ampliamente usado en la industria', b: 'Históricamente influyente', d: 'Base para modelos más modernos' },
                ].map((row) => (
                  <TableRow key={row.c}>
                    <TableCell component="th" scope="row">{row.c}</TableCell>
                    <TableCell>{row.a}</TableCell>
                    <TableCell>{row.b}</TableCell>
                    <TableCell>{row.d}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Section>

      {/* 3. Roles en el aseguramiento de calidad */}
      <Section id="roles" title="3. Roles en el aseguramiento de calidad">
        {[
          {
            title: 'Ingeniero de pruebas (Test Engineer)',
            resp: [
              'Diseñar, ejecutar y documentar casos de prueba.',
              'Automatizar pruebas cuando es posible.',
              'Reportar defectos y verificar correcciones.',
            ],
            inter: 'Trabaja con desarrolladores para entender funcionalidades y validar entregables.',
          },
          {
            title: 'Analista de calidad (QA Analyst)',
            resp: [
              'Definir criterios de aceptación.',
              'Elaborar estrategias de testing.',
              'Revisar procesos y detectar áreas de mejora.',
            ],
            inter: 'Colabora con Product Owners y Project Managers para asegurar el cumplimiento de requisitos.',
          },
          {
            title: 'Líder de calidad (QA Lead)',
            resp: [
              'Planificación del esfuerzo de QA.',
              'Supervisión del equipo de pruebas.',
              'Coordinación con desarrollo, gestión de riesgos y reporte a stakeholders.',
            ],
            inter: 'Articula entre devs, testers, PMs y clientes para alinear calidad con objetivos del proyecto.',
          },
        ].map((role) => (
          <Grid key={role.title} size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {role.title}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Responsabilidades
                </Typography>
                <List dense>
                  {role.resp.map((t) => (
                    <ListItem key={t} sx={{ py: 0 }}>
                      <ListItemText primaryTypographyProps={{ variant: 'body2' }} primary={t} />
                    </ListItem>
                  ))}
                </List>
                <Divider sx={{ my: 1.5 }} />
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Interacción
                </Typography>
                <Typography variant="body2">{role.inter}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Section>

      {/* 4. Análisis crítico */}
      <Section id="analisis" title="4. Análisis crítico">
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Riesgos de no implementar un proceso formal de calidad
              </Typography>
              <List dense>
                {[
                  'Errores no detectados: fallos en producción.',
                  'Pérdida de reputación: insatisfacción del usuario.',
                  'Costos elevados por correcciones tardías.',
                  'Retrasos por reprocesos y pérdida de tiempo.',
                ].map((t) => (
                  <ListItem key={t} sx={{ py: 0 }}>
                    <ListItemText primaryTypographyProps={{ variant: 'body2' }} primary={t} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Ejemplos de fallos significativos por falta de QA
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Knight Capital Group (2012)
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Un error en el sistema de trading automático causó pérdidas de $440M en 45 minutos por una actualización mal probada.
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Caso hipotético: Plataforma educativa sin QA
              </Typography>
              <Typography variant="body2">
                Una startup lanza sin pruebas formales y los estudiantes pierden progresos por errores de guardado, provocando cancelaciones masivas y el cierre del producto.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Section>



      {/* Footer */}
      <Box component="footer" sx={{ py: 4 }}>

      </Box>
    </>
  )
}
