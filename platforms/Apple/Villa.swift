import SwiftUI
import WebKit

@main
struct Villa: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color.black.ignoresSafeArea()
                GameView().ignoresSafeArea()
            }
            #if os(iOS)
            .statusBarHidden()
            .persistentSystemOverlays(.hidden)
            #else
            .frame(minWidth: 820, minHeight: 450)
            #endif
        }
        #if os(macOS)
        .defaultSize(width: 1280, height: 720)
        #endif
    }
}

@MainActor
private func makeGame() -> WKWebView {
    let config = WKWebViewConfiguration()
    config.mediaTypesRequiringUserActionForPlayback = []
    #if os(iOS)
    config.allowsInlineMediaPlayback = true
    #endif
    let game = WKWebView(frame: .zero, configuration: config)
    game.underPageBackgroundColor = .black
    #if os(iOS)
    game.isOpaque = false
    game.scrollView.bounces = false
    game.scrollView.contentInsetAdjustmentBehavior = .never
    game.scrollView.isScrollEnabled = false
    #endif
    guard let file = Bundle.main.url(forResource: "Game", withExtension: "html") else {
        game.loadHTMLString("<p>Game.html is missing from this build.</p>", baseURL: nil)
        return game
    }
    game.loadFileURL(file, allowingReadAccessTo: file)
    return game
}

#if os(iOS)
struct GameView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView { makeGame() }
    func updateUIView(_ view: WKWebView, context: Context) {}
}
#else
struct GameView: NSViewRepresentable {
    func makeNSView(context: Context) -> WKWebView { makeGame() }
    func updateNSView(_ view: WKWebView, context: Context) {}
}
#endif
