'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createBrand(formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const logoUrl = formData.get('logoUrl') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  if (!name) throw new Error('Name is required');

  try {
    await prisma.brand.create({
      data: { name, slug, description, logoUrl },
    });
    revalidatePath('/admin/brands');
  } catch (error) {
    throw new Error('Failed to create brand. It might already exist.');
  }
}

export async function deleteBrand(id: string, formData?: FormData): Promise<void> {
  try {
    await prisma.brand.delete({ where: { id } });
    revalidatePath('/admin/brands');
  } catch (error) {
    throw new Error('Failed to delete brand');
  }
}

export async function updateBrand(id: string, formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const logoUrl = formData.get('logoUrl') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  if (!name) throw new Error('Name is required');

  try {
    await prisma.brand.update({
      where: { id },
      data: { name, slug, description, logoUrl },
    });
    revalidatePath('/admin/brands');
  } catch (error) {
    throw new Error('Failed to update brand.');
  }
}
