using GymFitManager.BL.BE;
using GymFitManager.DL.DALC;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BC
{
    public class UsuarioBC
    {

        private UsuarioDALC UsuarioDALC = new UsuarioDALC();

        public UsuarioLoginDTO ValidarAcceso(string correo, string claveIngresada)
        {
            return UsuarioDALC.ValidarAcceso(correo,claveIngresada);
        }
    }
}
