def hybrid_score(ml_label, ml_confidence, nlp_score):
    label_map = {"Low": 0.3, "Moderate": 0.6, "High": 0.9}

    ml_numeric = label_map.get(ml_label, 0.5)
    final_score = (0.7 * ml_numeric) + (0.3 * nlp_score)

    if final_score < 0.4:
        return "Low"
    elif final_score < 0.7:
        return "Moderate"
    else:
        return "High"
