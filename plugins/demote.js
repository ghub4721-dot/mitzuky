/*Script Created By © Neo Flare
Recode By © Mane Official
JANGAN HAPUS CREDITS! HARGAI YANG BUAT SC?!!
HAPUS?! GUA ENC SEMUA!!? RECODE BY MANE OFFICIAL 2024-2025
*/
let handler = async (m, { mane, isAdmins, isBotAdmins, args, reply }) => {
  if (!m.isGroup) return reply(mess.group);
  if (!isAdmins) return reply(mess.admin);
  if (!isBotAdmins) return reply(mess.botAdmin);

  let user =
    m.quoted?.sender ||
    m.mentionedJid?.[0] ||
    (args[0] ? args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : null);

  if (!user) return reply('Tag atau reply pesan user yang mau diturunkan dari admin.');

  await mane.groupParticipantsUpdate(m.chat, [user], 'demote');
  return reply(`⬇️ Berhasil menurunkan @${user.split('@')[0]} dari admin grup.`, { mentions: [user] });
};

handler.command = ['demote'];
handler.tags = ['group'];
handler.help = ['demote'];
module.exports = handler;