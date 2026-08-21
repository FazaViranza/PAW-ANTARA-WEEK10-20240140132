const { askGemini } = require('../services/gemini.service');
const { Message } = require('../models');
const sendResponse = require('../utils/response');

async function chat(req, res) {
  try {
    const { message, save_history } = req.body;

    const reply = await askGemini(message);

    // Simpan history hanya jika user setuju
    if (save_history === true) {
      await Message.create({
        role: 'user',
        content: message,
      });

      await Message.create({
        role: 'assistant',
        content: reply,
      });
    }

    return sendResponse(res, {
      message: 'Berhasil dapat balasan',
      data: {
        reply,
        history_saved: save_history === true,
      },
    });
  } catch (err) {
    console.error('Gemini error:', err.message);

    return sendResponse(res, {
      code: 500,
      success: false,
      message: 'Gagal menghubungi AI, coba lagi nanti',
    });
  }
}

module.exports = { chat };