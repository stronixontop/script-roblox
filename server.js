const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/telegram', async (req, res) => {
    try {
        const { token, chat_id, text } = req.body;
        const r = await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
            chat_id,
            text,
            parse_mode: 'Markdown',
            disable_web_page_preview: true
        });
        res.json({ success: true, data: r.data });
    } catch (e) {
        res.json({ success: false, error: e.message });
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Proxy ready on port', PORT));