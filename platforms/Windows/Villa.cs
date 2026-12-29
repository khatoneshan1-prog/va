using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

internal sealed class Villa : Form {
    private readonly WebView2 view = new WebView2();
    private Rectangle savedBounds;
    private FormWindowState previousState;
    private Villa() {
        Text = "Abandoned Villa 8 Preview";
        BackColor = Color.Black;
        ClientSize = new Size(1280,720);
        MinimumSize = new Size(840,490);
        StartPosition = FormStartPosition.CenterScreen;
        view.Dock = DockStyle.Fill;
        view.DefaultBackgroundColor = Color.Black;
        Controls.Add(view);
    }
    protected override async void OnShown(EventArgs args) {
        base.OnShown(args);
        try {
            string folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"2007 Studio","Villa8Preview");
            var env = await CoreWebView2Environment.CreateAsync(null, folder);
            await view.EnsureCoreWebView2Async(env);
            var browser = view.CoreWebView2;
            browser.Settings.IsZoomControlEnabled = false;
            browser.Settings.AreDefaultContextMenusEnabled = false;
            browser.Settings.AreDevToolsEnabled = false;
            browser.Settings.AreHostObjectsAllowed = false;
            browser.Settings.IsWebMessageEnabled = false;
            browser.NewWindowRequested += (s,e) => e.Handled = true;
            var game = new Uri(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"Game.html"));
            if (!File.Exists(game.LocalPath)) throw new FileNotFoundException("Missing Game.html");
            browser.NavigationStarting += (s,e) => e.Cancel = !game.Equals(new Uri(e.Uri));
            browser.ContainsFullScreenElementChanged += (s,e) => {
                if (browser.ContainsFullScreenElement) {
                    previousState = WindowState;
                    WindowState = FormWindowState.Normal;
                    savedBounds = Bounds;
                    FormBorderStyle = FormBorderStyle.None;
                    Bounds = Screen.FromControl(this).Bounds;
                } else {
                    FormBorderStyle = FormBorderStyle.Sizable;
                    Bounds = savedBounds;
                    WindowState = previousState;
                }
            };
            browser.Navigate(game.AbsoluteUri);
            view.Focus();
        } catch(Exception error) {
            MessageBox.Show("The local game could not start. Check the game files and WebView2 Runtime.\n"+error.Message, Text);
            Close();
        }
    }
    [STAThread] static void Main() {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new Villa());
    }
}
