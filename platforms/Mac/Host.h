// 64-bit declarations for the limited set of public SDK calls in Villa.m.
// Xcode builds use the system headers instead.
#import <objc/NSObject.h>
typedef struct { double width, height; } NSSize;
typedef struct { double x, y; } NSPoint;
typedef struct { NSPoint origin; NSSize size; } NSRect;
enum {
  NSWindowStyleMaskTitled=1, NSWindowStyleMaskClosable=2,
  NSWindowStyleMaskMiniaturizable=4, NSWindowStyleMaskResizable=8,
  NSViewWidthSizable=2, NSViewHeightSizable=16, NSBackingStoreBuffered=2,
  NSApplicationActivationPolicyRegular=0, WKAudiovisualMediaTypeNone=0
};
@class NSURL, NSNotification, NSMenu, NSMenuItem;
@protocol NSApplicationDelegate <NSObject>
@end
@interface NSBundle : NSObject
+ (instancetype)mainBundle;
- (NSURL *)URLForResource:(NSString *)name withExtension:(NSString *)ext;
@end
@interface NSApplication : NSObject
+ (instancetype)sharedApplication;
- (void)setMainMenu:(NSMenu *)menu;
- (void)setDelegate:(id)delegate;
- (void)activateIgnoringOtherApps:(BOOL)active;
- (BOOL)setActivationPolicy:(NSInteger)policy;
- (void)run;
@end
@interface NSMenu : NSObject
- (instancetype)initWithTitle:(NSString *)title;
- (void)addItem:(NSMenuItem *)item;
- (NSMenuItem *)addItemWithTitle:(NSString *)title action:(SEL)action keyEquivalent:(NSString *)key;
@end
@interface NSMenuItem : NSObject
- (void)setSubmenu:(NSMenu *)menu;
@end
@interface NSWindow : NSObject
- (instancetype)initWithContentRect:(NSRect)rect styleMask:(NSUInteger)mask backing:(NSUInteger)backing defer:(BOOL)defer;
- (void)setTitle:(NSString *)title;
- (void)setReleasedWhenClosed:(BOOL)release;
- (void)setContentMinSize:(NSSize)size;
- (void)setContentView:(id)view;
- (void)center;
- (void)makeKeyAndOrderFront:(id)sender;
- (BOOL)makeFirstResponder:(id)responder;
@end
@interface WKWebViewConfiguration : NSObject
- (void)setMediaTypesRequiringUserActionForPlayback:(NSUInteger)types;
@end
@interface WKWebView : NSObject
- (instancetype)initWithFrame:(NSRect)rect configuration:(WKWebViewConfiguration *)config;
- (void)setAutoresizingMask:(NSUInteger)mask;
- (id)loadFileURL:(NSURL *)file allowingReadAccessToURL:(NSURL *)access;
- (id)loadHTMLString:(NSString *)source baseURL:(NSURL *)base;
@end
