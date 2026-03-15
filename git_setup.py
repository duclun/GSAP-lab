import subprocess
import os

def run_git_init():
    try:
        print("Checking git version...")
        res = subprocess.run(["git", "--version"], capture_output=True, text=True)
        print(f"Version output: {res.stdout.strip()}")
        
        print("Initializing git...")
        res = subprocess.run(["git", "init"], capture_output=True, text=True)
        print(f"Init output: {res.stdout.strip()}")
        
        print("Adding files...")
        res = subprocess.run(["git", "add", "."], capture_output=True, text=True)
        print(f"Add output: {res.stdout.strip()}")
        
        print("Committing...")
        res = subprocess.run(["git", "commit", "-m", "Initial commit from script"], capture_output=True, text=True)
        print(f"Commit output: {res.stdout.strip()}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    run_git_init()
