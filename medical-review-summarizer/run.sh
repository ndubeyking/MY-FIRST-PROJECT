#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║       Medical Review Summarizer          ║"
echo "╚══════════════════════════════════════════╝"
echo ""

if [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "⚠️  ANTHROPIC_API_KEY is not set."
    echo ""
    echo "Set it with:"
    echo "  export ANTHROPIC_API_KEY=your-key-here"
    echo ""
    exit 1
fi

echo "✓ API key detected"
echo ""
echo "Installing Python dependencies..."
pip install -r "$SCRIPT_DIR/backend/requirements.txt" -q

echo ""
echo "🚀 Starting server at http://localhost:8000"
echo "   Press Ctrl+C to stop"
echo ""

cd "$SCRIPT_DIR/backend"
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
