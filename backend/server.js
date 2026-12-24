// Local development only. Vercel uses api/index.js.
import 'dotenv/config';

const { default: app } = await import('./src/app.js');
const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`API running at http://localhost:${port}/api`));
