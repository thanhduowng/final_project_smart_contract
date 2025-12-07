#!/bin/bash

echo "🔨 Building contract..."
cd contract/pnk_lotery
iota move build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo ""
echo "✅ Build successful!"
echo ""
echo "🚀 Publishing contract to devnet..."
echo ""

# Deploy and capture output
OUTPUT=$(iota client publish --gas-budget 100000000 2>&1)
echo "$OUTPUT"

# Extract Package ID
PACKAGE_ID=$(echo "$OUTPUT" | grep -oP 'PackageID: \K0x[a-f0-9]+' | head -1)

if [ -z "$PACKAGE_ID" ]; then
    echo ""
    echo "⚠️  Could not extract Package ID automatically."
    echo "Please copy the Package ID from above and update lib/config.ts manually"
    exit 0
fi

echo ""
echo "✅ Contract deployed successfully!"
echo ""
echo "📦 Package ID: $PACKAGE_ID"
echo ""
echo "📝 Updating lib/config.ts..."

# Update config file
CONFIG_FILE="../../lib/config.ts"
if [ -f "$CONFIG_FILE" ]; then
    sed -i "s/export const DEVNET_PACKAGE_ID = \".*\"/export const DEVNET_PACKAGE_ID = \"$PACKAGE_ID\"/" "$CONFIG_FILE"
    echo "✅ Updated lib/config.ts with new Package ID"
else
    echo "⚠️  Could not find lib/config.ts"
    echo "Please manually update DEVNET_PACKAGE_ID to: $PACKAGE_ID"
fi

echo ""
echo "🎉 Done! Next steps:"
echo "1. Refresh your browser (F5)"
echo "2. Clear the lottery object (remove #hash from URL or click 'Tạo lottery mới')"
echo "3. Create a new lottery"
echo "4. Start playing!"
