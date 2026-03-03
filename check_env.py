"""
Script de validação do ambiente Python + Flask.
Execute com: python check_env.py
(com o venv ativado)
"""
import sys
import os

def main():
    errors = []
    print("=== Validação do ambiente Anuncie Aqui ===\n")

    # 1. Python
    print(f"Python: {sys.version.split()[0]} ({sys.executable})")
    if sys.version_info < (3, 10):
        errors.append("Recomendado Python 3.10+")
    print("  OK\n")

    # 2. Ambiente virtual
    in_venv = hasattr(sys, "real_prefix") or (
        hasattr(sys, "base_prefix") and sys.base_prefix != sys.prefix
    )
    if in_venv:
        print("Ambiente virtual: ativado")
    else:
        errors.append("Venv não detectado. Ative com: .\\venv\\Scripts\\Activate.ps1")
    print("  OK\n" if in_venv else "")

    # 3. Dependências
    deps = [
        ("flask", "Flask"),
        ("jinja2", "Jinja2"),
        ("PIL", "Pillow"),
        ("sqlite3", "SQLite (stdlib)"),
    ]
    for mod, name in deps:
        try:
            m = __import__(mod)
            if mod == "sqlite3":
                v = getattr(m, "sqlite_version", "?")
            else:
                try:
                    from importlib.metadata import version
                    v = version(mod if mod != "PIL" else "Pillow")
                except Exception:
                    v = getattr(m, "__version__", "?")
            print(f"{name}: {v}")
        except ImportError as e:
            errors.append(f"{name}: não instalado - {e}")
    print("  OK\n")

    # 4. Estrutura do projeto
    base = os.path.dirname(os.path.abspath(__file__))
    required = ["app.py", "templates/base.html", "templates/index.html", "static/css", "requirements.txt", ".gitignore"]
    for path in required:
        full = os.path.join(base, path)
        if os.path.exists(full):
            print(f"  {path}: existe")
        else:
            errors.append(f"Arquivo/pasta ausente: {path}")
    print()

    # 5. App Flask
    try:
        from app import app
        with app.test_client() as client:
            r = client.get("/")
            if r.status_code != 200:
                errors.append(f"GET / retornou {r.status_code}")
            elif b"Anuncie Aqui" not in r.data:
                errors.append("Resposta da rota / sem conteúdo esperado")
            else:
                print("Rota GET /: 200 OK, conteúdo correto")
    except Exception as e:
        errors.append(f"Erro ao testar app: {e}")
    print()

    if errors:
        print("=== FALHAS ===\n")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)
    print("=== Ambiente validado com sucesso ===\n")
    print("Para rodar a aplicação: python app.py")

if __name__ == "__main__":
    main()
