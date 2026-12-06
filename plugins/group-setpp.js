import { Jimp } from 'jimp';

let handler = async (m, { conn, usedPrefix, command, args, isOwner, isAdmin, isROwner }) => {
    try {
        let chat = m.chat
        let quoted = m.quoted ? m.quoted : m;
        if (!m.quoted) throw '🚩 Responde a una *Imagen.*';
        let mime = (quoted.msg || quoted).mimetype || '';
        var media = await quoted.download();
        let target = await chat;
        
        async function resizeImg(buffer) {
            const image = await Jimp.read(buffer);
            const resized = image.getWidth() > image.getHeight() 
                ? image.resize({ w: 720 }) 
                : image.resize({ h: 720 });
            
            await resized.getBuffer('image/jpeg'); // Asegura que se procese
            return {
                img: await resized.getBuffer('image/jpeg')
            };
        }
        
        var { img } = await resizeImg(media);
        
        await conn.query({
            tag: 'iq',
            attrs: {
                to: target,
                type: 'set',
                xmlns: 'w:profile:picture'
            },
            content: [{
                tag: 'picture',
                attrs: {
                    type: 'image'
                },
                content: img
            }]
        });
        
        m.reply('🚩 Imagen actualizada con éxito.');
    } catch (e) {
        return m.react('✖️');
    }
};

handler.help = ['setppgc']
handler.tags = ['group']
handler.command = ['setppgc', 'setppgrup', 'setppgp']
handler.admin = true 
handler.botAdmin = true 
export default handler;
