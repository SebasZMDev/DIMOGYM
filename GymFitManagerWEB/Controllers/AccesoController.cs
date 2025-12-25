using GymFitManager.BL.BE;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using GymFitManager.PL.WEB.Models;

namespace GymFitManager.PL.WEB.Controllers
{
    public class AccesoController : Controller
    {

        private readonly UsuarioModel _usuarioModel;

        public AccesoController()
        {
            _usuarioModel = new UsuarioModel();
        }



        public IActionResult Index()
        {
            return View();
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(string correo, string clave)
        {
            try
            {
                UsuarioLoginDTO usuario = _usuarioModel.ValidarAcceso(correo, clave);

                if (usuario == null)
                {
                    ViewBag.Error = "Correo o contraseña incorrectos";
                    return View("Index");
                }

                var claims = new List<Claim>
                {
                    new Claim(ClaimTypes.Name, usuario.NombreCompleto),
                    new Claim(ClaimTypes.Email, usuario.Correo),
                    new Claim(ClaimTypes.Role, usuario.NombreRol),
                    new Claim("IdUsuario", usuario.IdUsuario.ToString())
                };

                var claimsIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

                await HttpContext.SignInAsync(
                    CookieAuthenticationDefaults.AuthenticationScheme,
                    new ClaimsPrincipal(claimsIdentity)
                );

                if (usuario.NombreRol == "Administrador")
                    return RedirectToAction("Index", "Inicio");
                else if (usuario.NombreRol == "Socio")
                    return RedirectToAction("Index", "Inicio");

                return RedirectToAction("Index", "Inicio");
            }
            catch (Exception ex)
            {
                ViewBag.Error = ex.Message;
                return View("Index");
            }
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Index", "Acceso");
        }
    }
}
