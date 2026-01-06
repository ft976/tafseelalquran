import Image from 'next/image';

export function Logo(props: React.ComponentProps<typeof Image>) {
  return (
    <Image
      src="/logo.jpg"
      alt="Tafseel-al-Qur'an logo"
      width={40}
      height={40}
      {...props}
    />
  );
}
