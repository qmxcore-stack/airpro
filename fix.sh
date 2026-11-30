#!/bin/bash
# Revert text-white on WhatsApp buttons and other green buttons
sed -i 's/bg-\[#25D366\] hover:bg-\[#20bd5a\] text-slate-900/bg-\[#25D366\] hover:bg-\[#20bd5a\] text-white/g' src/components/*.tsx
sed -i 's/border-t border-slate-900 relative overflow-hidden/border-t border-blue-100 relative overflow-hidden/g' src/components/Contact.tsx
sed -i 's/text-slate-900 px-8/text-white px-8/g' src/components/Hero.tsx
sed -i 's/text-slate-900 px-5/text-white px-5/g' src/components/Hero.tsx
