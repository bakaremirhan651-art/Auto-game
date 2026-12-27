"""Betiklerin ortak parçası: dosya yolları."""
import os, sys
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # oyun klasörü
def argumanlar(*varsayilan):
    a = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ([] if '-P' in sys.argv or '--python' in sys.argv else sys.argv[1:])
    return [a[i] if i < len(a) else v for i, v in enumerate(varsayilan)]
