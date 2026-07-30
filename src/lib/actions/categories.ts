'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createCategory(formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  if (!name) throw new Error('Name is required');

  try {
    await prisma.category.create({
      data: { name, slug, description },
    });
    revalidatePath('/admin/categories');
  } catch (error) {
    throw new Error('Failed to create category. It might already exist.');
  }
}

export async function deleteCategory(id: string, formData?: FormData): Promise<void> {
  try {
    await prisma.category.delete({ where: { id } });
    revalidatePath('/admin/categories');
  } catch (error) {
    throw new Error('Failed to delete category');
  }
}

export async function updateCategory(id: string, formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  if (!name) throw new Error('Name is required');

  try {
    await prisma.category.update({
      where: { id },
      data: { name, slug, description },
    });
    revalidatePath('/admin/categories');
  } catch (error) {
    throw new Error('Failed to update category.');
  }
}
