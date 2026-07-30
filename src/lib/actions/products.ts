'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createProduct(formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const shortDescription = formData.get('shortDescription') as string;
  const fullDescription = formData.get('fullDescription') as string;
  const currentPrice = parseFloat(formData.get('currentPrice') as string);
  const categoryId = formData.get('categoryId') as string;
  const brandId = formData.get('brandId') as string;
  const isPublished = formData.get('isPublished') === 'on';
  const isFeatured = formData.get('isFeatured') === 'on';
  
  // Parse comma separated strings
  const keyFeaturesStr = formData.get('keyFeatures') as string;
  const keyFeatures = keyFeaturesStr ? keyFeaturesStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  
  const prosStr = formData.get('pros') as string;
  const pros = prosStr ? prosStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  
  const consStr = formData.get('cons') as string;
  const cons = consStr ? consStr.split(',').map(s => s.trim()).filter(Boolean) : [];

  // Parse specifications JSON
  const specificationsStr = formData.get('specifications') as string;
  let specifications = {};
  try {
    if (specificationsStr) {
      specifications = JSON.parse(specificationsStr);
    }
  } catch (e) {
    throw new Error("Invalid Specifications JSON");
  }

  if (!name || !shortDescription || !currentPrice || !categoryId || !brandId) {
    throw new Error('Missing required fields');
  }

  const imageUrl = formData.get('imageUrl') as string;

  await prisma.product.create({
    data: {
      name,
      slug,
      shortDescription,
      fullDescription: fullDescription || shortDescription,
      currentPrice,
      categoryId,
      brandId,
      isPublished,
      isFeatured,
      keyFeatures,
      pros,
      cons,
      specifications,
      ...(imageUrl ? {
        images: {
          create: {
            url: imageUrl,
            isPrimary: true,
          }
        }
      } : {})
    },
  });

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function updateProduct(id: string, formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const shortDescription = formData.get('shortDescription') as string;
  const fullDescription = formData.get('fullDescription') as string;
  const currentPrice = parseFloat(formData.get('currentPrice') as string);
  const categoryId = formData.get('categoryId') as string;
  const brandId = formData.get('brandId') as string;
  const isPublished = formData.get('isPublished') === 'on';
  const isFeatured = formData.get('isFeatured') === 'on';
  const imageUrl = formData.get('imageUrl') as string;
  
  const keyFeaturesStr = formData.get('keyFeatures') as string;
  const keyFeatures = keyFeaturesStr ? keyFeaturesStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  
  const prosStr = formData.get('pros') as string;
  const pros = prosStr ? prosStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  
  const consStr = formData.get('cons') as string;
  const cons = consStr ? consStr.split(',').map(s => s.trim()).filter(Boolean) : [];

  const specificationsStr = formData.get('specifications') as string;
  let specifications = {};
  try {
    if (specificationsStr) specifications = JSON.parse(specificationsStr);
  } catch (e) {
    throw new Error("Invalid Specifications JSON");
  }

  if (!name || !shortDescription || !currentPrice || !categoryId || !brandId) {
    throw new Error('Missing required fields');
  }

  await prisma.product.update({
    where: { id },
    data: {
      name,
      slug,
      shortDescription,
      fullDescription: fullDescription || shortDescription,
      currentPrice,
      categoryId,
      brandId,
      isPublished,
      isFeatured,
      keyFeatures,
      pros,
      cons,
      specifications,
      ...(imageUrl ? {
        images: {
          deleteMany: {},
          create: {
            url: imageUrl,
            isPrimary: true,
          }
        }
      } : {})
    },
  });

  revalidatePath('/admin/products');
  revalidatePath('/');
  redirect('/admin/products');
}

export async function deleteProduct(id: string, formData?: FormData): Promise<void> {
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath('/admin/products');
    revalidatePath('/');
  } catch (error) {
    throw new Error('Failed to delete product');
  }
}
