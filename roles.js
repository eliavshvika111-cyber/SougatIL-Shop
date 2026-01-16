import dotenv from "dotenv";
dotenv.config();

// ================== ROLES FROM ENV ==================
const ROLES = {
    ADMIN: process.env.ADMIN_ROLE_ID,
    HIGH_STAFF: process.env.HIGH_STAFF_ROLE_ID,
    LOW_STAFF: process.env.LOW_STAFF_ROLE_ID
};

// ================== BASIC ROLE CHECK ==================
export function hasRole(member, roleId) {
    if (!member || !member.roles) return false;
    return member.roles.cache.has(roleId);
}

// ================== ACCESS LEVEL ==================
export function getUserAccessLevel(member) {
    if (hasRole(member, ROLES.ADMIN)) return "ADMIN";
    if (hasRole(member, ROLES.HIGH_STAFF)) return "HIGH_STAFF";
    if (hasRole(member, ROLES.LOW_STAFF)) return "LOW_STAFF";
    return "NONE";
}

// ================== ACCESS CHECK ==================
export function canAccess(member, requiredLevel) {
    const access = getUserAccessLevel(member);

    const hierarchy = {
        ADMIN: 3,
        HIGH_STAFF: 2,
        LOW_STAFF: 1,
        NONE: 0
    };

    return hierarchy[access] >= hierarchy[requiredLevel];
}

// ================== USER INFO ==================
export function getDiscordUserInfo(member) {
    if (!member || !member.user) return "Unknown User";

    const username = member.user.username;
    const discriminator = member.user.discriminator;
    const id = member.user.id;

    return `👤 ${username}#${discriminator}\n🆔 ${id}`;
}

// ================== DISCORD LOG ==================
export async function sendRoleLog(webhookUrl, title, member, extra = "") {
    if (!webhookUrl) return;

    const userInfo = getDiscordUserInfo(member);
    const role = getUserAccessLevel(member);

    fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            embeds: [{
                title: title,
                description: `
${userInfo}
🎭 רול: **${role}**
🕒 ${new Date().toLocaleString("he-IL")}

${extra}
                `,
                color: role === "ADMIN" ? 16711680
                     : role === "HIGH_STAFF" ? 16753920
                     : role === "LOW_STAFF" ? 3447003
                     : 8421504
            }]
        })
    }).catch(() => {});
}