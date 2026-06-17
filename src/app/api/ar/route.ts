import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = parseInt(searchParams.get("id") || "1");
  const fallbackModel = {
    src: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    iosSrc: "https://modelviewer.dev/shared-assets/models/Astronaut.usdz"
  };

  const MODELS = [
    {
      id: 1,
      src: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
      iosSrc: "https://modelviewer.dev/shared-assets/models/Astronaut.usdz",
    },
    {
      id: 2,
      src: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    },
    {
      id: 3,
      src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/ToyCar/glTF-Binary/ToyCar.glb",
    },
    {
      id: 4,
      src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Fox/glTF-Binary/Fox.glb",
    },
    {
      id: 5,
      src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb",
    }
  ];

  const model = MODELS.find(m => m.id === id) || fallbackModel;
  
  // Make sure we always have an iosSrc (fallback to Astronaut if none)
  const iosSrc = model.iosSrc || fallbackModel.iosSrc;
  const src = model.src || fallbackModel.src;

  const userAgent = request.headers.get("user-agent") || "";
  const isIOS = /iPad|iPhone|iPod/.test(userAgent) || (userAgent.includes("Mac") && "ontouchend" in request);

  if (isIOS) {
    // Redirect directly to USDZ file for iOS Quick Look
    // iOS Safari automatically detects .usdz files and opens the AR viewer!
    return NextResponse.redirect(iosSrc);
  } else {
    // Redirect to Android Scene Viewer intent
    // This deep link opens Google's native AR viewer on Android
    const intentUrl = `intent://arvr.google.com/scene-viewer/1.0?file=${src}&mode=ar_only#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;S.browser_fallback_url=https://developers.google.com/ar;end;`;
    return NextResponse.redirect(intentUrl);
  }
}
