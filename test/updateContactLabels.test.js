const { buildUpdateContactLabelsPayload } = require('../whatsableApi');

describe('buildUpdateContactLabelsPayload', () => {
  it('sends the labels to add and to remove', () => {
    expect(buildUpdateContactLabelsPayload(['Hot Lead'], ['Cold Lead'])).toEqual({
      labels: ['Hot Lead'],
      selected_labels: ['Cold Lead'],
    });
  });

  it('keeps the labels to add when Remove All is selected', () => {
    // Whatsable clears every label first, then applies `labels`, so dropping them
    // here would leave the contact with no labels at all.
    expect(buildUpdateContactLabelsPayload(['Hot Lead', 'Maria'], ['__REMOVE_ALL__'])).toEqual({
      labels: ['Hot Lead', 'Maria'],
      selected_labels: ['__REMOVE_ALL__'],
    });
  });

  it('sends only Remove All when it is selected with other labels to remove', () => {
    expect(buildUpdateContactLabelsPayload([], ['Cold Lead', '__REMOVE_ALL__'])).toEqual({
      labels: [],
      selected_labels: ['__REMOVE_ALL__'],
    });
  });
});
