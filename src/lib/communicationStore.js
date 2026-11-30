import { SAMPLE_ROOM_CONVERSATIONS } from '../data/sampleChats';

// Retention policy: 1 week = 7 days
export const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function getStorageKey(studentId = 'std-101') {
  return `edubridge_room_messages_${studentId}`;
}

/**
 * Prune messages older than 1 week (7 days)
 */
function pruneExpiredMessages(messages) {
  const now = Date.now();
  return messages.filter((m) => {
    const time = m.createdAt ? new Date(m.createdAt).getTime() : now;
    return now - time <= ONE_WEEK_MS;
  });
}

/**
 * Get all active messages for a student communication room.
 * Shared across Student, Teacher, Parent, and Admin.
 * Retained for up to 1 week (7 days).
 */
export function getRoomMessages(studentId = 'std-101') {
  const key = getStorageKey(studentId);
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const valid = pruneExpiredMessages(parsed);
        if (valid.length !== parsed.length) {
          localStorage.setItem(key, JSON.stringify(valid));
        }
        return valid;
      }
    }
  } catch (err) {
    console.warn('[communicationStore] Error reading messages from storage:', err);
  }

  // Fallback to initial conversation seeds tagged with recent timestamp
  const defaultList = SAMPLE_ROOM_CONVERSATIONS[studentId]?.messages || [];
  const seeded = defaultList.map((m, idx) => ({
    ...m,
    createdAt: m.createdAt || new Date(Date.now() - (defaultList.length - idx) * 3600000).toISOString(),
  }));

  try {
    localStorage.setItem(key, JSON.stringify(seeded));
  } catch (_) {}

  return seeded;
}

/**
 * Add a new message to the room.
 * Persists to localStorage and notifies all roles across tabs & role views.
 */
export function addRoomMessage(studentId = 'std-101', message) {
  const key = getStorageKey(studentId);
  const current = getRoomMessages(studentId);

  const newEntry = {
    ...message,
    id: message.id || `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    createdAt: message.createdAt || new Date().toISOString(),
    timestamp: message.timestamp || 'Just now',
    translations: message.translations || {},
  };

  const updated = [...current, newEntry];
  const pruned = pruneExpiredMessages(updated);

  try {
    localStorage.setItem(key, JSON.stringify(pruned));
  } catch (err) {
    console.warn('[communicationStore] Failed to save message:', err);
  }

  // Broadcast to other components/tabs in real time
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('edubridge_new_message', {
        detail: { studentId, message: newEntry },
      })
    );
  }

  return newEntry;
}

/**
 * Update an existing message's translations in storage
 */
export function updateRoomMessageTranslation(studentId = 'std-101', messageId, langCode, translatedText) {
  const key = getStorageKey(studentId);
  const current = getRoomMessages(studentId);

  let updated = false;
  const newList = current.map((m) => {
    if (m.id === messageId) {
      updated = true;
      return {
        ...m,
        translations: {
          ...(m.translations || {}),
          [langCode]: translatedText,
        },
      };
    }
    return m;
  });

  if (updated) {
    try {
      localStorage.setItem(key, JSON.stringify(newList));
    } catch (_) {}

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('edubridge_update_message', {
          detail: { studentId, messageId, langCode, translatedText },
        })
      );
    }
  }

  return newList;
}
