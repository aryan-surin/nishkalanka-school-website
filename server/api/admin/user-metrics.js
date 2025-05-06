import { createClient } from '@supabase/supabase-js';

export default defineEventHandler(async (event) => {
  try {
    // Get admin token from request header
    const authHeader = getHeader(event, 'Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return createError({
        statusCode: 401,
        statusMessage: 'Unauthorized'
      });
    }
    
    // Initialize Supabase with admin rights
    const config = useRuntimeConfig();
    const supabase = createClient(
      config.supabaseUrl,
      config.supabaseServiceKey // Note: This requires a service key with higher privileges
    );
    
    // Get basic metrics
    const [userResult, appResult, recentErrorsResult] = await Promise.all([
      // Get user count and recent signups
      supabase.from('auth.users').select('count, created_at').order('created_at', { ascending: false }).limit(10),
      
      // Get application counts
      supabase.from('admissions').select('count'),
      
      // Get recent errors (you'd need an errors table)
      supabase.from('error_logs').select('*').order('created_at', { ascending: false }).limit(10)
    ]);
    
    return {
      success: true,
      metrics: {
        users: {
          total: userResult.data?.[0]?.count || 0,
          recentSignups: userResult.data || []
        },
        applications: {
          total: appResult.data?.[0]?.count || 0
        },
        errors: {
          recent: recentErrorsResult.data || [],
          total: recentErrorsResult.data?.length || 0
        }
      }
    };
  } catch (error) {
    console.error('Error fetching admin metrics:', error);
    return createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch metrics'
    });
  }
});
