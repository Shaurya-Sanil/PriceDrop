import { NextResponse } from 'next/server';
import SiteLike from '@/lib/models/siteLike.model';
import { connectToDB } from '@/lib/mongoose';

export async function GET() {
  await connectToDB();
  let doc = await SiteLike.findOne();
  if (!doc) {
    doc = await SiteLike.create({ likeCount: 0 });
  }
  return NextResponse.json({ likeCount: doc.likeCount });
}

export async function POST() {
  await connectToDB();
  let doc = await SiteLike.findOne();
  if (!doc) {
    doc = await SiteLike.create({ likeCount: 1 });
  } else {
    doc.likeCount += 1;
    await doc.save();
  }
  return NextResponse.json({ likeCount: doc.likeCount });
}