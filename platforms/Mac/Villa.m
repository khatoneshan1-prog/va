// Alternate AppKit host for building the same offline game from Linux.
#ifdef VILLA_PORTABLE
#import "Host.h"
#else
#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
#endif

@interface VillaHost : NSObject <NSApplicationDelegate>
@end

static NSWindow *window;
static WKWebView *game;
static VillaHost *host;

static void menu(NSApplication *app) {
    NSMenu *bar = [NSMenu new];
    NSMenuItem *root = [NSMenuItem new];
    [bar addItem:root];
    NSMenu *commands = [[NSMenu alloc] initWithTitle:@"Villa"];
    [commands addItemWithTitle:@"Hide Villa" action:@selector(hide:) keyEquivalent:@"h"];
    [commands addItemWithTitle:@"Quit Villa" action:@selector(terminate:) keyEquivalent:@"q"];
    [root setSubmenu:commands];
    root = [NSMenuItem new];
    [bar addItem:root];
    NSMenu *edit = [[NSMenu alloc] initWithTitle:@"Edit"];
    [edit addItemWithTitle:@"Copy" action:@selector(copy:) keyEquivalent:@"c"];
    [edit addItemWithTitle:@"Paste" action:@selector(paste:) keyEquivalent:@"v"];
    [edit addItemWithTitle:@"Select All" action:@selector(selectAll:) keyEquivalent:@"a"];
    [root setSubmenu:edit];
    [app setMainMenu:bar];
}

@implementation VillaHost
- (BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication *)app {
    return YES;
}
- (void)applicationDidFinishLaunching:(NSNotification *)notification {
    NSApplication *app = [NSApplication sharedApplication];
    menu(app);
    NSRect rect = {{0,0},{1180,650}};
    window = [[NSWindow alloc] initWithContentRect:rect
        styleMask:NSWindowStyleMaskTitled | NSWindowStyleMaskClosable |
                  NSWindowStyleMaskMiniaturizable | NSWindowStyleMaskResizable
        backing:NSBackingStoreBuffered defer:NO];
    [window setTitle:@"Abandoned Villa 8 Preview"];
    [window setContentMinSize:(NSSize){820,420}];
    [window setReleasedWhenClosed:NO];
    WKWebViewConfiguration *config = [WKWebViewConfiguration new];
    [config setMediaTypesRequiringUserActionForPlayback:WKAudiovisualMediaTypeNone];
    game = [[WKWebView alloc] initWithFrame:rect configuration:config];
    [game setAutoresizingMask:NSViewWidthSizable | NSViewHeightSizable];
    [window setContentView:game];
    [window center];
    [window makeKeyAndOrderFront:nil];
    [window makeFirstResponder:game];
    [app activateIgnoringOtherApps:YES];
    NSURL *file = [[NSBundle mainBundle] URLForResource:@"Game" withExtension:@"html"];
    if (file) [game loadFileURL:file allowingReadAccessToURL:file];
    else [game loadHTMLString:@"<h1>Game.html is missing</h1>" baseURL:nil];
}
@end

int main(void) {
    @autoreleasepool {
        NSApplication *app = [NSApplication sharedApplication];
        [app setActivationPolicy:NSApplicationActivationPolicyRegular];
        host = [VillaHost new];
        [app setDelegate:host];
        [app run];
    }
    return 0;
}
