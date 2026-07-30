'use server';

import { prisma } from '@/lib/prisma';
import { setAdminSession, logout } from '@/lib/auth';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';

export async function loginAdmin(formData: FormData): Promise<void> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  // Check if any admin exists
  const adminCount = await prisma.admin.count();

  if (adminCount === 0) {
    // Seed first admin
    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        name: 'Super Admin',
      },
    });
    await setAdminSession(email);
    redirect('/admin');
  }

  // Admin exists, verify credentials
  const admin = await prisma.admin.findUnique({ where: { email } });
  
  if (!admin) {
    throw new Error('Invalid credentials');
  }

  const isValidPassword = await bcrypt.compare(password, admin.password);
  
  if (!isValidPassword) {
    throw new Error('Invalid credentials');
  }

  await setAdminSession(admin.email);
  redirect('/admin');
}

export async function logoutAdmin(): Promise<void> {
  await logout();
  redirect('/login');
}
