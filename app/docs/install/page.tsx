import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";

export default function InstallPage() {
  return (
    <>
      <h1 className="text-white">Installation</h1>
      <p className="text-xl text-gray-500">
        Get BlindSpot up and running on your machine.
      </p>

      <h2 className="text-white">System Requirements</h2>
      <ul className="p-3">
        <li className="text-white pb-3">
          <strong>Windows:</strong> Windows 10 or 11 (64-bit)
        </li>
        <li className="text-white pb-3">
          <strong>macOS:</strong> 11.0 Big Sur or later (Intel or Apple Silicon)
        </li>
        <li className="text-white pb-3">
          <strong>Linux:</strong> Ubuntu 20.04+, Fedora, or Arch
        </li>
      </ul>

      <h2 className="text-white">Direct Download</h2>
      <p className="text-lime-500 mt-4 mb-4">
        The easiest way to install BlindSpot is by downloading the pre-built
        installer for your OS from our releases page.
      </p>

      <h2 className="text-white">Build from Source</h2>
      <p className="text-lime-500 mt-4 mb-4">
        If you are a developer or want to verify the code yourself, follow these
        steps:
      </p>
      <CodeBlock
        language="bash"
        code={`# Install Rust and Node.js first\n# Then clone the repo\ngit clone https://github.com/lcc33/blindspot-app\n\n# Install dependencies\nnpm install\n\n# Run development build\nnpm run tauri dev`}
      />
      <Callout type="info">
        Building from source requires the Rust toolchain and C++ build tools
        installed.
      </Callout>
    </>
  );
}
