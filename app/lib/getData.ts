import { supabase } from './supabase'
import { Product } from '../data'

// دالة بتجيب كل المنتجات
export async function getProducts() {
  const { data, error } = await supabase.from('products').select('*')
  
  if (error) {
    console.error('Error fetching products:', error)
    return []
  }
  return data as Product[]
}

// دالة بتجيب منتجات قسم معين (زي الهوديز أو التيشيرتات)
export async function getProductsByCategory(category: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
  
  if (error) {
    console.error('Error fetching products:', error)
    return []
  }
  return data as Product[]
}