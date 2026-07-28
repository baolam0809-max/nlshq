import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 
  process.env.SUPABASE_URL || 
  process.env.VITE_SUPABASE_URL || 
  'https://fhikehwfuqlvpajivgae.supabase.co';

const SUPABASE_SERVICE_KEY = 
  process.env.SUPABASE_SERVICE_ROLE_KEY || 
  process.env.SUPABASE_ANON_KEY || 
  process.env.VITE_SUPABASE_ANON_KEY || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZoaWtlaHdmdXFsdnBhaml2Z2FlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NTIzNTUxMSwiZXhwIjoyMTAwODExNTExfQ.fhyr74pCRMgIekxvCRvRHyvkUZtjUTrqLJRfUNsDVBo';

export const supabaseServer = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    persistSession: false
  }
});

// Helper functions for database operations with graceful fallbacks
export async function dbGetLessons() {
  try {
    const { data, error } = await supabaseServer
      .from('lesson_plans')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase get lessons query warning:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn('Supabase get lessons error:', err);
    return null;
  }
}

export async function dbSaveLesson(lesson: any) {
  try {
    const payload = {
      id: lesson.id,
      user_id: lesson.userId || lesson.user_id,
      user_name: lesson.userName || lesson.user_name || 'Giáo viên',
      title: lesson.title,
      subject: lesson.subject,
      grade: lesson.grade,
      framework: lesson.framework,
      template: lesson.template,
      status: lesson.status,
      original_content: lesson.originalContent || lesson.original_content,
      integrated_content: lesson.integratedContent || lesson.integrated_content,
      created_at: lesson.createdAt || lesson.created_at || Date.now(),
      date_string: lesson.dateString || lesson.date_string || new Date().toLocaleDateString('vi-VN')
    };

    const { data, error } = await supabaseServer
      .from('lesson_plans')
      .upsert(payload)
      .select();

    if (error) {
      console.warn('Supabase save lesson warning:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn('Supabase save lesson error:', err);
    return null;
  }
}

export async function dbDeleteLesson(id: string) {
  try {
    const { error } = await supabaseServer
      .from('lesson_plans')
      .delete()
      .eq('id', id);

    if (error) {
      console.warn('Supabase delete lesson warning:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase delete lesson error:', err);
    return false;
  }
}

export async function dbGetLogs() {
  try {
    const { data, error } = await supabaseServer
      .from('audit_logs')
      .select('*')
      .order('created_at_timestamp', { ascending: false })
      .limit(100);

    if (error) {
      console.warn('Supabase get logs warning:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn('Supabase get logs error:', err);
    return null;
  }
}

export async function dbAddLog(log: { userEmail: string; action: string; details: string; type?: string }) {
  try {
    const payload = {
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toLocaleTimeString('vi-VN') + ' ' + new Date().toLocaleDateString('vi-VN'),
      created_at_timestamp: Date.now(),
      user_email: log.userEmail,
      action: log.action,
      details: log.details,
      type: log.type || 'info'
    };

    const { error } = await supabaseServer
      .from('audit_logs')
      .insert(payload);

    if (error) {
      console.warn('Supabase add log warning:', error.message);
    }
  } catch (err) {
    console.warn('Supabase add log error:', err);
  }
}

export async function dbSaveUser(user: any) {
  try {
    const payload = {
      uid: user.uid,
      email: user.email,
      name: user.name,
      role: user.role,
      school: user.school || '',
      created_at: user.createdAt || Date.now()
    };

    const { data, error } = await supabaseServer
      .from('users_profile')
      .upsert(payload)
      .select();

    if (error) {
      console.warn('Supabase save user warning:', error.message);
    }
    return data;
  } catch (err) {
    console.warn('Supabase save user error:', err);
    return null;
  }
}

export async function dbGetUsersCount() {
  try {
    const { count, error } = await supabaseServer
      .from('users_profile')
      .select('*', { count: 'exact', head: true });

    if (error || count === null) return null;
    return count;
  } catch (err) {
    return null;
  }
}
