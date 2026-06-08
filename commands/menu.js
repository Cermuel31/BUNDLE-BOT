export default async function info(client, message) {
  try {
    const remoteJid = message.key.remoteJid;

    const promoMessage = `
Need fast printing? 🖨️
║ Send your documents &
║ Photos to 0995957560
║ Colour printing also available
║📍 FIND US IN D 2
║ Affordable • Quick • Clear print
║ Free delivery available
╚══════════════════════════
`;

    await client.sendMessage(
      remoteJid,
      {
        text: promoMessage
      },
      { quoted: message }
    );

  } catch (err) {
    console.log("error while sending promo:", err);
  }
}