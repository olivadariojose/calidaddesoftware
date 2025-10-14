// C:\Users\oliva\Desktop\calidaddelsoftware\app\(dashboard)\chai\page.tsx

'use client';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

const Code = ({ children }: { children: React.ReactNode }) => (
    <Box
        component="pre"
        sx={{
            p: 2,
            bgcolor: 'grey.900',
            color: 'grey.100',
            borderRadius: 2,
            overflow: 'auto',
            fontSize: { xs: 12, sm: 13 },
            lineHeight: 1.6,
            m: 0,
        }}
    >
        <code>{children}</code>
    </Box>
);

export default function Page() {
    return (
        <>
            {/* Top bar */}
            <AppBar position="sticky" color="default" elevation={0}>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Chai • Aserciones en JS
                    </Typography>
                    <Button href="#estilos" variant="text">Estilos</Button>
                    <Button href="#tipos" variant="text">Tipos</Button>
                    <Button href="#mocha" variant="contained">Ejemplo Mocha</Button>
                </Toolbar>
            </AppBar>

            {/* Hero */}
            <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
                <Container>
                    <Grid container spacing={4} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="h3" gutterBottom>
                                Tema: Chai y aserciones en Chai
                            </Typography>
                            <Typography sx={{ mb: 3 }}>
                                Chai es una librería de aserciones para pruebas en JavaScript, comúnmente
                                utilizada con Mocha. Permite expresar expectativas claras y legibles.
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <Button variant="contained" href="#que-es">¿Qué es una aserción?</Button>
                                <Button variant="outlined" href="#tipos">Tipos de aserciones</Button>
                            </Box>
                            <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                <Chip label="Expect" />
                                <Chip label="Should" />
                                <Chip label="Assert" />
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Card sx={{ p: 2 }}>
                                <CardContent>
                                    <Typography variant="subtitle1" gutterBottom>
                                        Ejemplo rápido
                                    </Typography>
                                    <Code>{`import { expect } from 'chai';

expect(2 + 2).to.equal(4);`}</Code>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ¿Qué es una aserción? */}
            <Box id="que-es" sx={{ py: { xs: 6, md: 8 } }}>
                <Container>
                    <Grid container spacing={4}>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Typography variant="h4" gutterBottom>¿Qué es una aserción?</Typography>
                            <Typography sx={{ mb: 2 }}>
                                Una aserción comprueba si un valor cumple una condición esperada. Si no se cumple, lanza un error.
                            </Typography>
                            <Code>{`expect(2 + 2).to.equal(4);

// Si 2 + 2 !== 4, la prueba falla.`}</Code>
                        </Grid>
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">Beneficios</Typography>
                                    <List>
                                        <ListItem>Pruebas legibles</ListItem>
                                        <ListItem>Mantenimiento sencillo</ListItem>
                                        <ListItem>Integración con Mocha y más</ListItem>
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Divider />

            {/* Estilos de aserción */}
            <Box id="estilos" sx={{ py: { xs: 6, md: 8 } }}>
                <Container>
                    <Typography variant="h4" gutterBottom>Estilos de aserción en Chai</Typography>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">1. Expect</Typography>
                                    <Typography sx={{ mb: 1 }}>
                                        Estilo popular por legibilidad.
                                    </Typography>
                                    <Code>{`expect(valor).to.equal(esperado);
expect([1,2,3]).to.have.lengthOf(3);`}</Code>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">2. Should</Typography>
                                    <Typography sx={{ mb: 1 }}>
                                        Getter <code>should</code> en los objetos.
                                    </Typography>
                                    <Code>{`valor.should.equal(esperado);
[1,2,3].should.include(2);
// evitar con null/undefined`}</Code>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">3. Assert</Typography>
                                    <Typography sx={{ mb: 1 }}>
                                        Estilo clásico y funcional.
                                    </Typography>
                                    <Code>{`assert.equal(valor, esperado);
assert.deepEqual({a:1}, {a:1});`}</Code>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Tipos comunes */}
            <Box id="tipos" sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
                <Container>
                    <Typography variant="h4" gutterBottom>Principales tipos de aserciones</Typography>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle1">Igualdad</Typography>
                            <Code>{`expect(4).to.equal(2 + 2);
assert.strictEqual(4, 2 + 2);`}</Code>

                            <Typography variant="subtitle1" sx={{ mt: 3 }}>Comparación profunda</Typography>
                            <Code>{`expect({a:1}).to.deep.equal({a:1});`}</Code>

                            <Typography variant="subtitle1" sx={{ mt: 3 }}>Inclusión</Typography>
                            <Code>{`expect([1,2,3]).to.include(2);
expect('hello world').to.include('world');`}</Code>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle1">Tipos</Typography>
                            <Code>{`expect('abc').to.be.a('string');
expect([1,2]).to.be.an('array');`}</Code>

                            <Typography variant="subtitle1" sx={{ mt: 3 }}>Existencia</Typography>
                            <Code>{`expect(valor).to.exist;
assert.exists(valor);`}</Code>

                            <Typography variant="subtitle1" sx={{ mt: 3 }}>Veracidad</Typography>
                            <Code>{`expect(true).to.be.true;
expect(false).to.be.false;`}</Code>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Encadenadas */}
            <Box sx={{ py: { xs: 6, md: 8 } }}>
                <Container>
                    <Typography variant="h4" gutterBottom>Aserciones encadenadas</Typography>
                    <Code>{`expect(user).to.have.property('name').that.is.a('string');`}</Code>
                </Container>
            </Box>

            {/* Mocha */}
            <Box id="mocha" sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.paper' }}>
                <Container>
                    <Grid container spacing={4}>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Typography variant="h4" gutterBottom>Integración con Mocha</Typography>
                            <Code>{`const { expect } = require('chai');

describe('Suma', () => {
  it('debería sumar dos números', () => {
    expect(2 + 3).to.equal(5);
  });
});`}</Code>
                        </Grid>
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">Casos de uso comunes</Typography>
                                    <List>
                                        <ListItem>Validación de respuestas de API</ListItem>
                                        <ListItem>Verificación de estructuras de objetos</ListItem>
                                        <ListItem>Comprobación de errores lanzados</ListItem>
                                    </List>
                                    <Code>{`expect(() => JSON.parse('{mal json}')).to.throw();`}</Code>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* CTA final */}
            <Box sx={{ py: { xs: 6, md: 8 } }}>
                <Container>
                    <Card sx={{ p: { xs: 2, sm: 3 } }}>
                        <CardContent>
                            <Grid container spacing={2} alignItems="center">
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <Typography variant="h5" gutterBottom>Conclusión</Typography>
                                    <Typography>
                                        Chai facilita pruebas expresivas. Sus tres estilos se adaptan a tu equipo y se integra con Mocha.
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'stretch', md: 'flex-end' }, flexWrap: 'wrap' }}>
                                        <Button variant="contained" href="https://www.chaijs.com/" target="_blank" rel="noopener">Docs Chai</Button>
                                        <Button variant="outlined" href="https://mochajs.org/" target="_blank" rel="noopener">Docs Mocha</Button>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Container>
            </Box>

            {/* Footer */}
            <Box component="footer" sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>

            </Box>
        </>
    );
}
