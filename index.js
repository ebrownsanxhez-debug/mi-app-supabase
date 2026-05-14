import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://fnfkjpnjnlmpofdhtthf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZuZmtqcG5qbmxtcG9mZGh0dGhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2MzI3MDUsImV4cCI6MjA5NDIwODcwNX0.hXZrMkpd9px49ayspXJ5s3yRNpC3KLmILOhe3kN1M_I'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
const { data, error } = await supabase
.from('Estudiante')
.select('*')
if (error) {
console.log('Error:' , error)
} else {
console.log('Datos:' , data)
}
}
obtenerEstudiantes()