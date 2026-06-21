// src/services/notify.service.ts

export const sendWhatsAppAlert = async (phone: string, eventType: string, ticketId: string, extraData?: any) => {
    try {
        // Construct the payload that would normally be sent to a telecom API
        const payload = {
            messaging_product: "whatsapp",
            to: phone,
            type: "template",
            template: {
                name: eventType.toLowerCase(),
                language: { code: "en" },
                components: [
                    {
                        type: "body",
                        parameters: [
                            { type: "text", text: ticketId },
                            { type: "text", text: extraData?.status || "UPDATED" }
                        ]
                    }
                ]
            }
        };

        // Simulate network latency for the telecom provider
        await new Promise(resolve => setTimeout(resolve, 800));

        console.log(`\n[Webhook Triggered] 📱 Sent WhatsApp Alert to ${phone}`);
        console.log(`- Event: ${eventType}`);
        console.log(`- Ticket ID: ${ticketId}`);
        console.log(`- Status: ${extraData?.status || 'N/A'}\n`);

        return true;
    } catch (error) {
        console.error('[Webhook Error] Failed to dispatch notification:', error);
        return false;
    }
};